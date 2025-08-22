import { NavLink } from 'react-router-dom'
import React from 'react'

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	return (
		<div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Inter, system-ui, Arial, sans-serif' }}>
			<aside style={{ width: 220, background: '#0f172a', color: 'white', padding: 16 }}>
				<div style={{ fontWeight: 700, marginBottom: 16, fontSize: 18 }}>FC Configurator</div>
				<nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
					<NavLink to="/dashboard" style={linkStyle}>Dashboard</NavLink>
					<NavLink to="/ports" style={linkStyle}>Ports</NavLink>
					<NavLink to="/modes" style={linkStyle}>Modes</NavLink>
					<NavLink to="/pid" style={linkStyle}>PID Tuning</NavLink>
					<NavLink to="/receiver" style={linkStyle}>Receiver</NavLink>
					<NavLink to="/cli" style={linkStyle}>CLI</NavLink>
				</nav>
			</aside>
			<main style={{ flex: 1, background: '#0b1022', color: '#e2e8f0' }}>
				<header style={{ padding: '12px 16px', borderBottom: '1px solid #1f2937', display: 'flex', justifyContent: 'space-between' }}>
					<div>Connected: <span style={{ color: '#22c55e' }}>USB</span></div>
					<div style={{ opacity: 0.8 }}>BetaFlight / iNav</div>
				</header>
				<div style={{ padding: 16 }}>{children}</div>
			</main>
		</div>
	)
}

const linkStyle = ({ isActive }: { isActive: boolean }) => ({
	padding: '8px 10px',
	borderRadius: 6,
	textDecoration: 'none',
	color: 'white',
	background: isActive ? '#1e293b' : 'transparent',
})