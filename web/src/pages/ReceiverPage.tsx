import React from 'react'

export const ReceiverPage: React.FC = () => {
	const channels = [
		{ name: 'Roll', value: 1500 },
		{ name: 'Pitch', value: 1500 },
		{ name: 'Yaw', value: 1500 },
		{ name: 'Throttle', value: 1000 },
		{ name: 'AUX1', value: 1000 },
		{ name: 'AUX2', value: 2000 },
	]

	return (
		<div>
			<h2 style={{ marginBottom: 12 }}>Receiver</h2>
			<div style={{ display: 'grid', gap: 8 }}>
				{channels.map((c) => (
					<div key={c.name}>
						<div style={{ marginBottom: 4 }}>{c.name}: <strong>{c.value}</strong></div>
						<div style={{ background: '#111827', height: 10, borderRadius: 4 }}>
							<div style={{ width: `${(c.value - 1000) / 10}%`, height: '100%', background: '#22c55e', borderRadius: 4 }} />
						</div>
					</div>
				))}
			</div>
		</div>
	)
}