import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import PID from './pages/PID'
import Receiver from './pages/Receiver'
import Modes from './pages/Modes'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/pid" element={<PID />} />
        <Route path="/receiver" element={<Receiver />} />
        <Route path="/modes" element={<Modes />} />
      </Route>
    </Routes>
  )
}

export default App
