import React from 'react'

export const ModesPage: React.FC = () => {
	const modes = [
		{ name: 'ARM', aux: 'AUX1', range: [1300, 1800] },
		{ name: 'ANGLE', aux: 'AUX2', range: [1700, 2100] },
	]
	return (
		<div>
			<h2 style={{ marginBottom: 12 }}>Modes</h2>
			<div style={{ display: 'grid', gap: 8 }}>
				{modes.map((m) => (
					<div key={m.name} style={{ background: '#0f172a', border: '1px solid #1f2937', borderRadius: 8, padding: 12 }}>
						<div style={{ display: 'flex', justifyContent: 'space-between' }}>
							<div style={{ fontWeight: 600 }}>{m.name}</div>
							<div style={{ opacity: 0.8 }}>Channel: {m.aux}</div>
						</div>
						<div style={{ marginTop: 8 }}>Range: {m.range[0]} - {m.range[1]}</div>
					</div>
				))}
			</div>
		</div>
	)
}