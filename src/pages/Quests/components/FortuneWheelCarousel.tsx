import { motion, type Transition } from 'framer-motion'
import type { FortunePrize } from '../../../implemintation/types/FortunePrize'
import pointerUrl from '../../../assets/icons/pointer.svg'

type Props = {
  strip: FortunePrize[]
  translateX: number
  transition: Transition
  onAnimationComplete: () => void
  visualSrc: Record<FortunePrize['visual'], string>
}

export function FortuneWheelCarousel({
  strip,
  translateX,
  transition,
  onAnimationComplete,
  visualSrc,
}: Props) {
  return (
    <div className="fortune-wheel__viewport">
      <motion.div
        className="fortune-wheel__strip"
        initial={false}
        animate={{ x: translateX }}
        transition={transition}
        onAnimationComplete={onAnimationComplete}
      >
        {strip.map((prize, i) => (
          <article key={`${i}-${prize.id}`} className="carousel-card">
            <span className="carousel-card__category">{prize.category}</span>
            <div className="carousel-card__art">
              <img
                className="carousel-card__prize-img"
                src={visualSrc[prize.visual]}
                alt=""
                decoding="async"
              />
            </div>
            <span className="carousel-card__prize">{prize.prize}</span>
          </article>
        ))}
      </motion.div>

      <div className="fortune-wheel__fade fortune-wheel__fade--left" aria-hidden />
      <div className="fortune-wheel__fade fortune-wheel__fade--right" aria-hidden />

      <div className="fortune-wheel__selector" aria-hidden>
          <img src={pointerUrl} alt="pointer" />
      </div>
    </div>
  )
}

