import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import type { FcInfo } from '../lib/types'

export default function Dashboard() {
  const [info, setInfo] = useState<FcInfo | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.getInfo()
      .then(setInfo)
      .catch((e) => setError(e.message))
  }, [])

  if (error) {
    return <div style={{ color: 'crimson' }}>Failed to load: {error}</div>
  }

  if (!info) {
    return <div>Loading FC info…</div>
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
      <div style={{ border: '1px solid #eee', padding: 16, borderRadius: 8 }}>
        <h3 style={{ marginTop: 0 }}>Firmware</h3>
        <div>{info.firmware.toUpperCase()} {info.version}</div>
        {info.target && <div>Target: {info.target}</div>}
        {info.mcu && <div>MCU: {info.mcu}</div>}
        {info.buildDate && <div>Build: {new Date(info.buildDate).toLocaleString()}</div>}
      </div>
      <div style={{ border: '1px solid #eee', padding: 16, borderRadius: 8 }}>
        <h3 style={{ marginTop: 0 }}>Status</h3>
        <div>Mode: {info.mode?.name ?? 'Unknown'}</div>
        <div>Armed: {info.arming?.armed ? 'Yes' : 'No'}</div>
        {info.arming?.reason && !info.arming.armed && <div>Reason: {info.arming.reason}</div>}
        {typeof info.uptimeSec === 'number' && <div>Uptime: {Math.floor(info.uptimeSec)}s</div>}
      </div>
      <div style={{ border: '1px solid #eee', padding: 16, borderRadius: 8 }}>
        <h3 style={{ marginTop: 0 }}>Battery</h3>
        {info.battery ? (
          <>
            <div>Voltage: {info.battery.voltage.toFixed(1)} V</div>
            {info.battery.cellCount && <div>Cells: {info.battery.cellCount}S</div>}
          </>
        ) : (
          <div>Not available</div>
        )}
      </div>
      <div style={{ border: '1px solid #eee', padding: 16, borderRadius: 8 }}>
        <h3 style={{ marginTop: 0 }}>Craft</h3>
        <div>Name: {info.craftName ?? '—'}</div>
      </div>
    </div>
  )
}