import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import CoverStudio from './pages/CoverStudio'
import FormattingDashboard from './pages/FormattingDashboard'
import Bookstore from './pages/Bookstore'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/cover-studio" replace />} />
          <Route path="cover-studio" element={<CoverStudio />} />
          <Route path="formatting" element={<FormattingDashboard />} />
          <Route path="store" element={<Bookstore />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
