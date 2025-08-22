import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{ width: 220, padding: 16, borderRight: '1px solid #eee' }}>
        <h2 style={{ marginTop: 0 }}>FC Config</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/pid">PID Tuning</NavLink>
          <NavLink to="/receiver">Receiver</NavLink>
          <NavLink to="/modes">Modes</NavLink>
        </nav>
        <div style={{ marginTop: 16, fontSize: 12, color: '#777' }}>
          API: {(import.meta as any).env?.VITE_API_BASE_URL || '(relative)'}
        </div>
      </aside>
      <main style={{ flex: 1, padding: 24 }}>
        <Outlet />
      </main>
    </div>
  )
}