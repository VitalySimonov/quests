import { FortuneWheel } from './components/FortuneWheel'
import { Share } from './components/Share'
import { QuestsContent } from './components/QuestsContent'
import { Footer } from './components/Footer'

export function QuestsPage() {
  return (
    <div className="quests-layout">
      <div className="account-quests">
        <header className="account-quests__page-title">
          <h1 className="account-quests__account-heading">Аккаунт</h1>
        </header>

        <div className="account-quests__panel">
          <div className="account-quests__section-head">
            <h2 className="account-quests__section-title">Квесты</h2>
          </div>

          <div className="account-quests__grid">
            <div className="account-quests__top-row">
              <FortuneWheel />
              <Share />
            </div>
            <QuestsContent />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
