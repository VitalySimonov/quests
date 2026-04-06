import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { QuestsPage } from './pages/Quests/QuestsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<QuestsPage />} />
      </Routes>
    </BrowserRouter>
  )
}
