import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import { Layout } from './components/Layout'
import { DashboardPage } from './pages/DashboardPage'
import { PortsPage } from './pages/PortsPage'
import { ModesPage } from './pages/ModesPage'
import { PidPage } from './pages/PidPage'
import { ReceiverPage } from './pages/ReceiverPage'
import { CliPage } from './pages/CliPage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/ports" element={<PortsPage />} />
        <Route path="/modes" element={<ModesPage />} />
        <Route path="/pid" element={<PidPage />} />
        <Route path="/receiver" element={<ReceiverPage />} />
        <Route path="/cli" element={<CliPage />} />
        <Route path="*" element={<div style={{ padding: 16 }}>Not Found</div>} />
      </Routes>
    </Layout>
  )
}

export default App
