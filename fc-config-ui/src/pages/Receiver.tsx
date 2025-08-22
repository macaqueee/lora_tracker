import { useEffect, useRef, useState } from 'react'
import { api } from '../lib/api'
import type { ReceiverSnapshot } from '../lib/types'

function percentFromUs(us: number) {
  const min = 1000
  const max = 2000
  const clamped = Math.max(min, Math.min(max, us))
  return Math.round(((clamped - min) / (max - min)) * 100)
}

export default function Receiver() {
  const [snapshot, setSnapshot] = useState<ReceiverSnapshot | null>(null)
  const [error, setError] = useState<string | null>(null)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    async function tick() {
      try {
        const data = await api.getReceiver()
        setSnapshot(data)
        setError(null)
      } catch (e: any) {
        setError(e.message || String(e))
      }
    }
    tick()
    timerRef.current = window.setInterval(tick, 200)
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [])

  if (error) return <div style={{ color: 'crimson' }}>Error: {error}</div>
  if (!snapshot) return <div>Loading receiver…</div>

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Receiver</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {snapshot.channels.map((ch) => {
          const pct = percentFromUs(ch.us)
          return (
            <div key={ch.name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 80 }}>{ch.name}</div>
              <div style={{ flex: 1, height: 14, background: '#f2f2f2', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ width: `${pct}%`, height: '100%', background: '#4caf50' }} />
              </div>
              <div style={{ width: 80, textAlign: 'right' }}>{ch.us}µs</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}