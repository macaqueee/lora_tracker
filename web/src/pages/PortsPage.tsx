import React from 'react'

export const PortsPage: React.FC = () => {
	const mockPorts = [
		{ id: 'UART1', serialRx: false, telemetry: true, peripherals: ['GPS'] },
		{ id: 'UART2', serialRx: true, telemetry: false, peripherals: [] },
	]

	return (
		<div>
			<h2 style={{ marginBottom: 12 }}>Ports</h2>
			<table style={{ width: '100%', borderCollapse: 'collapse' }}>
				<thead>
					<tr>
						<th style={th}>Port</th>
						<th style={th}>Serial RX</th>
						<th style={th}>Telemetry</th>
						<th style={th}>Peripherals</th>
					</tr>
				</thead>
				<tbody>
					{mockPorts.map((p) => (
						<tr key={p.id}>
							<td style={td}>{p.id}</td>
							<td style={td}><input type="checkbox" checked={p.serialRx} readOnly /></td>
							<td style={td}><input type="checkbox" checked={p.telemetry} readOnly /></td>
							<td style={td}>{p.peripherals.join(', ') || '—'}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}

const th: React.CSSProperties = { textAlign: 'left', borderBottom: '1px solid #1f2937', padding: 8 }
const td: React.CSSProperties = { borderBottom: '1px solid #111827', padding: 8 }