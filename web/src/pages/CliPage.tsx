import React, { useState } from 'react'

export const CliPage: React.FC = () => {
	const [input, setInput] = useState('version\nstatus')
	const [output, setOutput] = useState('')

	return (
		<div>
			<h2 style={{ marginBottom: 12 }}>CLI</h2>
			<div style={{ display: 'grid', gap: 8 }}>
				<textarea
					rows={10}
					value={input}
					onChange={(e) => setInput(e.target.value)}
					style={{ width: '100%', background: '#0f172a', color: 'white', border: '1px solid #1f2937', borderRadius: 8, padding: 8 }}
				/>
				<div style={{ display: 'flex', gap: 8 }}>
					<button style={btn} onClick={() => setOutput(prev => prev + `\n$ ${input}\nOK`)}>Send</button>
					<button style={btn} onClick={() => { setInput(''); setOutput('') }}>Clear</button>
				</div>
				<pre style={{ background: '#0f172a', border: '1px solid #1f2937', borderRadius: 8, padding: 8, whiteSpace: 'pre-wrap' }}>{output || '—'}</pre>
			</div>
		</div>
	)
}

const btn: React.CSSProperties = { background: '#1f2937', color: 'white', border: '1px solid #374151', padding: '8px 12px', borderRadius: 6, cursor: 'pointer' }