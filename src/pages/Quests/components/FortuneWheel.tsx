import type { CSSProperties, ReactNode } from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { type Transition } from 'framer-motion'
import type { FortunePrize } from '../../../implemintation/types/FortunePrize'
import triangleUrl from '../../../assets/triangle.svg'
import blueGiftUrl from '../../../assets/blue-gift.svg'
import redGiftUrl from '../../../assets/red-gift.svg'
import explosionUrl from '../../../assets/explosion.svg'
import giftIconUrl from '../../../assets/gift-icon.svg'
import gift7Url from '../../../assets/gift-7.svg'
import { FORTUNE_PRIZES } from '../constants/fortunePrizes'
import { FortuneWheelCarousel } from './FortuneWheelCarousel'
import { FortuneWheelCooldownTimer } from './FortuneWheelCooldownTimer'
import {
  formatCooldownParts,
  getWheelCooldownRemainingMs,
  setLastWheelSpinAt,
} from '../utils/fortuneWheelCooldown'

const VISUAL_SRC: Record<FortunePrize['visual'], string> = {
  blueGift: blueGiftUrl,
  redGift: redGiftUrl,
  boom: explosionUrl,
}


/** Шаг ленты = ширина карточки + gap (макет: 120×208, gap 4px). См. --fw-card-w / --fw-gap. */
const FW_CARD_PX = 120
const FW_GAP_PX = 4
const STEP_PX = FW_CARD_PX + FW_GAP_PX

/** Макс. сдвиг индекса за один спин (см. computeTargetIndex: ~5n + 2n−2). */
const MAX_SPIN_OFFSET = 61

/** Длина ленты в DOM: запас относительно одного прокрута. */
const STRIP_LENGTH = 71

/** Стартовый индекс 0 … STRIP_LENGTH−1−MAX_SPIN_OFFSET, чтобы target никогда не > 70. */
const SAFE_START_RANGE = STRIP_LENGTH - MAX_SPIN_OFFSET

/** После спина при idx > порога — мгновенный сброс на idx % n (тот же приз, безопасно для следующего спина). */
const RESET_THRESHOLD = STRIP_LENGTH - 1 - MAX_SPIN_OFFSET

const INSTANT_TRANSITION: Transition = { duration: 0 }

/** Одна кривая на весь спин — без стыков keyframes и без linear, чтобы не было рывков по скорости. */
const SPIN_TRANSITION: Transition = {
  type: 'tween',
  duration: 6,
  ease: [0.2, 0.82, 0.35, 1],
}

function randomStartIndex(): number {
  return Math.floor(Math.random() * SAFE_START_RANGE)
}

/**
 * 1-я и 2-я карточки в ленте (индексы 0 и 1) — у края; показываем ту же «колонку» призов,
 * но 10-ю и 11-ю карточку (индексы 9 и 10, счёт с 1).
 */
function adjustInitialCenterIndex(idx: number): number {
  return idx <= 1 ? idx + 9 : idx
}

function initialStripState(): { centerIndex: number; translateX: number } {
  const centerIndex = adjustInitialCenterIndex(randomStartIndex())
  return { centerIndex, translateX: -centerIndex * STEP_PX }
}

function buildStrip(): FortunePrize[] {
  const n = FORTUNE_PRIZES.length
  return Array.from({ length: STRIP_LENGTH }, (_, i) => FORTUNE_PRIZES[i % n]!)
}

function computeTargetIndex(current: number, n: number, winner: number): number {
  const minExtra = 5 * n + Math.floor(Math.random() * n)
  let t = current + minExtra
  t += (winner - (t % n) + n) % n
  const maxIdx = STRIP_LENGTH - 1
  if (t > maxIdx) {
    const rMax = maxIdx % n
    t = maxIdx - ((rMax - winner + n) % n)
  }
  return t
}

type Props = {
  children?: ReactNode
  /** Текущий день стрика 1–7 (подсветка полоски). */
  streakDay?: number
}

/** Верхний левый блок — колесо фортуны. */
export function FortuneWheel({ children, streakDay = 1 }: Props) {
  const streakStep = Math.min(7, Math.max(1, streakDay))
  const streakFrac = streakStep / 7
  const [stripInit] = useState(() => initialStripState())
  const [centerIndex, setCenterIndex] = useState(stripInit.centerIndex)
  const [translateX, setTranslateX] = useState(stripInit.translateX)
  const [spinning, setSpinning] = useState(false)
  const [instantMove, setInstantMove] = useState(false)
  const [winModalOpen, setWinModalOpen] = useState(false)
  const [wonPrize, setWonPrize] = useState<FortunePrize | null>(null)
  const [cooldownRemainingMs, setCooldownRemainingMs] = useState(() => getWheelCooldownRemainingMs())

  const centerIndexRef = useRef(centerIndex)
  const ignoreTransitionEndRef = useRef(false)
  const expectSpinCompleteRef = useRef(false)
  const recordSpinCooldownRef = useRef(false)

  useEffect(() => {
    centerIndexRef.current = centerIndex
  }, [centerIndex])

  const strip = useMemo(buildStrip, [])

  useEffect(() => {
    const tick = () => setCooldownRemainingMs(getWheelCooldownRemainingMs())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  const onStripAnimationComplete = useCallback(() => {
    if (ignoreTransitionEndRef.current) return

    const idx = centerIndexRef.current
    const n = FORTUNE_PRIZES.length

    if (expectSpinCompleteRef.current) {
      expectSpinCompleteRef.current = false
      const prize = FORTUNE_PRIZES[idx % n]
      if (prize) {
        setWonPrize(prize)
        setWinModalOpen(true)
      }
    }

    if (recordSpinCooldownRef.current) {
      recordSpinCooldownRef.current = false
      setLastWheelSpinAt(Date.now())
      setCooldownRemainingMs(getWheelCooldownRemainingMs())
    }

    setSpinning(false)

    if (idx <= RESET_THRESHOLD) return

    const next = idx % n

    ignoreTransitionEndRef.current = true
    setInstantMove(true)
    setCenterIndex(next)
    setTranslateX(-next * STEP_PX)

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setInstantMove(false)
        ignoreTransitionEndRef.current = false
      })
    })
  }, [])

  const spin = useCallback(() => {
    if (spinning) return
    if (getWheelCooldownRemainingMs() > 0) return
    const n = FORTUNE_PRIZES.length
    const winner = Math.floor(Math.random() * n)
    const fromIdx = centerIndexRef.current
    const target = computeTargetIndex(fromIdx, n, winner)
    expectSpinCompleteRef.current = true
    recordSpinCooldownRef.current = true
    setSpinning(true)
    setCenterIndex(target)
    setTranslateX(-target * STEP_PX)
  }, [spinning])

  const closeWinModal = useCallback(() => {
    setWinModalOpen(false)
    setWonPrize(null)
  }, [])

  useEffect(() => {
    if (!winModalOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWinModal()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [winModalOpen, closeWinModal])

  const stripTransition: Transition = instantMove
    ? INSTANT_TRANSITION
    : spinning
      ? SPIN_TRANSITION
      : INSTANT_TRANSITION

  const onCooldown = cooldownRemainingMs > 0
  const { h: hh, m: mm, s: ss } = formatCooldownParts(cooldownRemainingMs)

  return (
    <section className="quests-slot quests-slot--fortune-wheel" aria-label="Колесо фортуны">
      {children ?? (
        <div className="fortune-wheel">
          <header className="fortuna-head">
            <div className="fortuna-head__text">
              <h2 className="fortuna-head__title">Колесо фортуны</h2>
              <p className="fortuna-head__sub">
                Испытайте удачу раз в день
                <br />
                и выигрывайте бонусы для VPN!
              </p>
            </div>
            <img
              className="fortuna-head__emblem"
              src={triangleUrl}
              alt=""
              width={72}
              height={72}
              decoding="async"
            />
          </header>

          <div className="fortune-wheel__viewport-wrap">
            {onCooldown ? (
              <FortuneWheelCooldownTimer hh={hh} mm={mm} ss={ss} />
            ) : (
              <FortuneWheelCarousel
                strip={strip}
                translateX={translateX}
                transition={stripTransition}
                onAnimationComplete={onStripAnimationComplete}
                visualSrc={VISUAL_SRC}
              />
            )}
          </div>

          {onCooldown ? null :
          <button
            type="button"
            className={onCooldown ? 'fortune-cta fortune-cta--cooldown' : 'fortune-cta'}
            disabled={spinning || onCooldown || winModalOpen}
            aria-busy={spinning}
            title={onCooldown ? 'Следующая попытка через 24 часа после последнего вращения' : undefined}
            onClick={spin}
          >Испытать удачу
            <img className="fortune-cta__icon" src={giftIconUrl} alt="" width={20} height={20} />
          </button>
          }

          <div className="streak">
            <p className="streak__text">
              Крути колесо 7 дней подряд без пропусков и получи на 7-й день гарантированный 1 день
              подписки!
            </p>
            <div
              className="streak__bar streak__bar--scale"
              role="group"
              aria-label={`День стрика ${streakStep} из 7`}
              style={{ '--streak-frac': String(streakFrac) } as CSSProperties}
            >
              <div className="streak__fill" aria-hidden />
              <div className="streak__days" role="list">
                {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                  <div key={d} className="streak__day" role="listitem">
                    {d === 7 ? (
                      <span className="streak__num-wrap">
                        <img className="streak__gift-7" src={gift7Url} alt="" />
                        <span className="streak__num">{d}</span>
                      </span>
                    ) : (
                      <span className="streak__num">{d}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {winModalOpen && wonPrize ? (
            <div className="prize-modal" role="presentation">
              <button
                type="button"
                className="prize-modal__backdrop"
                aria-label="Закрыть"
                onClick={closeWinModal}
              />
              <div
                className="prize-modal__dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="prize-win-title"
              >
                {wonPrize.prize.toLowerCase() === 'завтра' ? 
                  <p className="prize-modal__subhead">В другой раз<br />повезёт!</p>: 
                  <p className="prize-modal__subhead">Поздравляем!<br />Вы выиграли</p>
                }

                <div className="prize-modal__prize">
                    <span className="prize-modal__category">{wonPrize.category}</span>
                    <img
                    className="prize-modal__img"
                    src={VISUAL_SRC[wonPrize.visual]}
                    alt=""
                    decoding="async"
                  />
                    <span className="prize-modal__value">{wonPrize.prize}</span>
                </div>
               
                {wonPrize.prize.toLowerCase() === 'завтра' ? null: 
                    wonPrize.prize.toLowerCase() === 'бесплатные' ?
                    <p className="prize-modal__hint">Они уже добавлены к вашей подписке</p>:
                    <p className="prize-modal__hint">Активируйте в течение 24 часов</p>
                }

                <button type="button" className="prize-modal__cta" onClick={closeWinModal}>
                  Продолжить
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </section>
  )
}
