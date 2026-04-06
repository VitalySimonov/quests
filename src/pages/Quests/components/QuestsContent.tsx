import { useCallback, useState } from 'react'
import { QUEST_ITEMS } from '../constants/quests'
import type { QuestStatus } from './Quest'
import { Quest } from './Quest'
import { readCompletedQuestIds, writeCompletedQuestIds } from '../utils/questCompletionStorage'

export function QuestsContent() {
  const [completedIds, setCompletedIds] = useState(() => readCompletedQuestIds())

  const markComplete = useCallback((questId: string) => {
    setCompletedIds((prev) => {
      if (prev.has(questId)) return prev
      const next = new Set(prev)
      next.add(questId)
      writeCompletedQuestIds(next)
      return next
    })
  }, [])

  return (
    <section className="quests-slot quests-slot--quests" aria-label="Квесты">
      <div className="quests-content__stack">
        {QUEST_ITEMS.map((item) => {
          const status: QuestStatus =
            completedIds.has(item.id) || item.status === 'completed' ? 'completed' : 'available'

          return (
            <Quest
              key={item.id}
              id={item.id}
              title={item.title}
              description={item.description}
              buttonIcon={item.buttonIcon}
              buttonText={item.buttonText}
              status={status}
              onButtonClick={() => markComplete(item.id)}
            />
          )
        })}
      </div>
    </section>
  )
}
