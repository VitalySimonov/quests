import type { ReactNode } from 'react'

function twoDigits(value: string) {
  return value.padStart(2, '0').slice(-2)
}

function renderDigitBoxes(value: string): ReactNode {
  const [a, b] = twoDigits(value).split('')
  return (
    <div className="fortune-cooldown__row" aria-hidden>
      <div className="fortune-cooldown__box">{a}</div>
      <div className="fortune-cooldown__box">{b}</div>
    </div>
  )
}

type Props = {
  hh: string
  mm: string
  ss: string
}

export function FortuneWheelCooldownTimer({ hh, mm, ss }: Props) {
  return (
    <div className="fortune-cooldown fortune-cooldown--embed" aria-live="polite">
      <div
        className="fortune-cooldown__timer"
        role="timer"
        aria-label={`Следующее вращение через ${hh} часов ${mm} минут ${ss} секунд`}
      >
        <div className="fortune-cooldown__parts">
          <div className="fortune-cooldown__segment">
            {renderDigitBoxes(hh)}
            <span className="fortune-cooldown__label">Часы</span>
          </div>
          <span className="fortune-cooldown__colon" aria-hidden>
            :
          </span>
          <div className="fortune-cooldown__segment">
            {renderDigitBoxes(mm)}
            <span className="fortune-cooldown__label">Минуты</span>
          </div>
          <span className="fortune-cooldown__colon" aria-hidden>
            :
          </span>
          <div className="fortune-cooldown__segment">
            {renderDigitBoxes(ss)}
            <span className="fortune-cooldown__label">Секунды</span>
          </div>
        </div>
      </div>
    </div>
  )
}

