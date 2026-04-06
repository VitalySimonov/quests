import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { QuestsPage } from './pages/Quests/QuestsPage'

export default function App() {
  const basename =
    import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route path="/" element={<QuestsPage />} />
      </Routes>
    </BrowserRouter>
  )
}
