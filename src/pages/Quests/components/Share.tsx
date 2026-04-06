import type { ReactNode } from 'react'

const DEFAULT_TITLE = 'Расскажи о Hiro'

const DEFAULT_PARAGRAPHS = [
  'Просто напиши пост/статью о нас в крупном канале или на своей странице в соцсетях со ссылкой на нас.',
  'Пришли ссылку на пост/статью — и мы начислим тебе от 15 до 90 дней VPN бесплатно!',
  'Чем больше охват, тем длиннее подарок!',
] as const

const DEFAULT_BUTTON = 'Отправить ссылки'

type Props = {
  children?: ReactNode
  title?: string
  paragraphs?: readonly string[]
  buttonText?: string
  onButtonClick?: () => void
}

/** Верхний правый блок — карточка «поделиться / рассказать о Hiro». */
export function Share({
  children,
  title = DEFAULT_TITLE,
  paragraphs = DEFAULT_PARAGRAPHS,
  buttonText = DEFAULT_BUTTON,
  onButtonClick,
}: Props) {
  return (
    <section className="quests-slot quests-slot--share" aria-label="Share">
      {children ?? (
        <article className="share-card">
          <div className="share-card__badge-row">
            <span className="share-card__badge">Доступен</span>
          </div>

          <h3 className="share-card__title">{title}</h3>

          <div className="share-card__body">
            {paragraphs.map((text, i) => (
              <p key={i} className="share-card__text">
                {text}
              </p>
            ))}
          </div>

          <button type="button" className="share-card__cta" onClick={onButtonClick}>
            {buttonText}
          </button>
        </article>
      )}
    </section>
  )
}
