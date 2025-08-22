export type Axis = 'roll' | 'pitch' | 'yaw'

export interface AxisPid {
  p: number
  i: number
  d: number
  f?: number
}

export interface PidProfile {
  profileId: number
  description?: string
  pid: Record<Axis, AxisPid>
}

export interface FcInfo {
  firmware: 'betaflight' | 'inav'
  version: string
  target?: string
  mcu?: string
  craftName?: string
  buildDate?: string
  uptimeSec?: number
  arming?: {
    armed: boolean
    reason?: string
  }
  mode?: {
    name: string
  }
  battery?: {
    voltage: number
    cellCount?: number
  }
}

export interface RcChannel {
  name: string
  us: number
}

export interface ReceiverSnapshot {
  channels: RcChannel[]
}

export interface ModeRange {
  name: string
  auxChannel: string
  range: [number, number]
  active: boolean
}