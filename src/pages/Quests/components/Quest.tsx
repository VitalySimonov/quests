export type QuestStatus = 'available' | 'completed'

export type QuestProps = {
  id: string
  title: string
  description: string
  /** Иконка справа в кнопке; `null` — только текст. */
  buttonIcon: string | null
  buttonText: string
  status: QuestStatus
  onButtonClick?: () => void
}

const STATUS_LABEL: Record<QuestStatus, string> = {
  available: 'Доступен',
  completed: 'Выполнен',
}

export function Quest({ id, title, description, buttonIcon, buttonText, status, onButtonClick }: QuestProps) {
  const showButton = status === 'available' && Boolean(buttonText.trim())

  return (
    <article className="quest" data-quest-id={id}>
      <div className="quest__badge-row">
        <span className={`quest__badge quest__badge--${status}`}>{STATUS_LABEL[status]}</span>
      </div>

      <h3 className="quest__title">{title}</h3>

      <p className="quest__description">{description}</p>

      {showButton ? (
        <button
          type="button"
          className={`quest__cta${buttonIcon ? ' quest__cta--with-icon' : ''}`}
          onClick={onButtonClick}
        >
          <span className="quest__cta-text">{buttonText}</span>
          {buttonIcon ? (
            <img
              src={buttonIcon}
              alt=""
              className="quest__cta-icon-img"
              width={20}
              height={20}
              decoding="async"
            />
          ) : null}
        </button>
      ) : null}
    </article>
  )
}
