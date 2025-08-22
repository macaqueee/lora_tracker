import React, { useState } from 'react'

export const PidPage: React.FC = () => {
	const [p, setP] = useState(40)
	const [i, setI] = useState(30)
	const [d, setD] = useState(25)
	return (
		<div>
			<h2 style={{ marginBottom: 12 }}>PID Tuning</h2>
			<div style={{ display: 'grid', gap: 12, maxWidth: 500 }}>
				<Slider label="P" value={p} onChange={setP} />
				<Slider label="I" value={i} onChange={setI} />
				<Slider label="D" value={d} onChange={setD} />
				<button style={btnPrimary} onClick={() => alert(`Saved: P${p} I${i} D${d}`)}>Save</button>
			</div>
		</div>
	)
}

const Slider: React.FC<{ label: string; value: number; onChange: (v: number) => void }> = ({ label, value, onChange }) => (
	<div>
		<div style={{ marginBottom: 4 }}>{label}: <strong>{value}</strong></div>
		<input type="range" min={0} max={100} value={value} onChange={(e) => onChange(Number(e.target.value))} />
	</div>
)

const btnPrimary: React.CSSProperties = {
	background: '#2563eb',
	color: 'white',
	border: 'none',
	padding: '8px 12px',
	borderRadius: 6,
	cursor: 'pointer',
}