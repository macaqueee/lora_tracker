import React from 'react'
import { useDashboardData } from '../hooks/useFlightData'

export const DashboardPage: React.FC = () => {
	const { firmware, status, gps } = useDashboardData()
	return (
		<div>
			<h2 style={{ marginBottom: 12 }}>Dashboard</h2>
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
				<Card title="Firmware">
					<div>Name: <strong>{firmware.data?.name ?? '—'}</strong></div>
					<div>Version: <strong>{firmware.data?.version ?? '—'}</strong></div>
					<div>Target: <strong>{firmware.data?.target ?? '—'}</strong></div>
				</Card>
				<Card title="Status">
					<div>Armed: <strong>{status.data?.armed ? 'Yes' : 'No'}</strong></div>
					<div>Battery: <strong>{status.data?.batteryVoltage ? `${status.data.batteryVoltage.toFixed(1)} V` : '—'}</strong></div>
					<div>RSSI: <strong>{status.data?.rssiDb ?? '—'} dB</strong></div>
				</Card>
				<Card title="GPS">
					<div>Sats: <strong>{gps.data?.sats ?? '—'}</strong></div>
					<div>Fix: <strong>{gps.data?.fix ? 'Yes' : 'No'}</strong></div>
					<div>Lat/Lon: <strong>{gps.data?.lat ?? '—'} / {gps.data?.lon ?? '—'}</strong></div>
				</Card>
			</div>
		</div>
	)
}

const Card: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
	<div style={{ background: '#0f172a', border: '1px solid #1f2937', borderRadius: 8, padding: 12 }}>
		<div style={{ fontWeight: 600, marginBottom: 8 }}>{title}</div>
		<div style={{ opacity: 0.9 }}>{children}</div>
	</div>
)