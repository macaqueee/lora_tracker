import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import type { Axis, PidProfile } from '../lib/types'

const axes: Axis[] = ['roll', 'pitch', 'yaw']

export default function PID() {
  const [profile, setProfile] = useState<PidProfile | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [savedOk, setSavedOk] = useState(false)

  useEffect(() => {
    api.getPid()
      .then((p) => setProfile(p))
      .catch((e) => setError(e.message))
  }, [])

  function update(axis: Axis, key: 'p' | 'i' | 'd', value: number) {
    if (!profile) return
    const next = {
      ...profile,
      pid: {
        ...profile.pid,
        [axis]: {
          ...profile.pid[axis],
          [key]: value,
        },
      },
    }
    setProfile(next)
  }

  async function onSave() {
    if (!profile) return
    setSaving(true)
    setError(null)
    setSavedOk(false)
    try {
      const updated = await api.updatePid(profile)
      setProfile(updated)
      setSavedOk(true)
    } catch (e: any) {
      setError(e.message || String(e))
    } finally {
      setSaving(false)
    }
  }

  if (error) return <div style={{ color: 'crimson' }}>Error: {error}</div>
  if (!profile) return <div>Loading PID profile…</div>

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>PID Tuning</h2>
      <div style={{ marginBottom: 12, color: savedOk ? 'green' : '#555' }}>
        {savedOk ? 'Saved successfully' : 'Adjust values and click Save'}
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', minWidth: 520 }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid #eee' }}>Axis</th>
              <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid #eee' }}>P</th>
              <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid #eee' }}>I</th>
              <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid #eee' }}>D</th>
            </tr>
          </thead>
          <tbody>
            {axes.map((axis) => (
              <tr key={axis}>
                <td style={{ padding: '8px 12px', borderBottom: '1px solid #f3f3f3' }}>{axis.toUpperCase()}</td>
                {(['p', 'i', 'd'] as const).map((key) => (
                  <td key={key} style={{ padding: '8px 12px', borderBottom: '1px solid #f3f3f3' }}>
                    <input
                      type="number"
                      step="1"
                      value={profile.pid[axis][key]}
                      onChange={(e) => update(axis, key, Number(e.target.value))}
                      style={{ width: 80 }}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 16 }}>
        <button onClick={onSave} disabled={saving}>
          {saving ? 'Saving…' : 'Save'}
        </button>
      </div>
    </div>
  )
}