import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import type { ModeRange } from '../lib/types'

export default function Modes() {
  const [modes, setModes] = useState<ModeRange[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.getModes()
      .then(setModes)
      .catch((e) => setError(e.message))
  }, [])

  if (error) return <div style={{ color: 'crimson' }}>Error: {error}</div>
  if (!modes) return <div>Loading modes…</div>

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Modes</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', minWidth: 520 }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid #eee' }}>Mode</th>
              <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid #eee' }}>Aux Channel</th>
              <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid #eee' }}>Range</th>
              <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid #eee' }}>Active</th>
            </tr>
          </thead>
          <tbody>
            {modes.map((m) => (
              <tr key={`${m.name}-${m.auxChannel}`}>
                <td style={{ padding: '8px 12px', borderBottom: '1px solid #f3f3f3' }}>{m.name}</td>
                <td style={{ padding: '8px 12px', borderBottom: '1px solid #f3f3f3' }}>{m.auxChannel}</td>
                <td style={{ padding: '8px 12px', borderBottom: '1px solid #f3f3f3' }}>{m.range[0]} – {m.range[1]}</td>
                <td style={{ padding: '8px 12px', borderBottom: '1px solid #f3f3f3' }}>{m.active ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}