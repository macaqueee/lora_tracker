import type { FcInfo, PidProfile, ReceiverSnapshot, ModeRange } from './types'

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || ''

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const url = API_BASE_URL ? `${API_BASE_URL}${path}` : path
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    ...init,
  })
  if (!response.ok) {
    const text = await response.text().catch(() => '')
    throw new Error(`API ${response.status} ${response.statusText}: ${text}`)
  }
  return (await response.json()) as T
}

export const api = {
  getInfo(): Promise<FcInfo> {
    return apiFetch('/api/info')
  },
  getPid(): Promise<PidProfile> {
    return apiFetch('/api/pid')
  },
  updatePid(profile: PidProfile): Promise<PidProfile> {
    return apiFetch('/api/pid', {
      method: 'PUT',
      body: JSON.stringify(profile),
    })
  },
  getReceiver(): Promise<ReceiverSnapshot> {
    return apiFetch('/api/receiver')
  },
  getModes(): Promise<ModeRange[]> {
    return apiFetch('/api/modes')
  },
}