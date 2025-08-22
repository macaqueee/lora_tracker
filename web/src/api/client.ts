import axios from 'axios'
import { z } from 'zod'

const API_BASE = import.meta.env.VITE_API_BASE || '/api'

export const http = axios.create({
	baseURL: API_BASE,
	headers: { 'Content-Type': 'application/json' },
})

// Schemas
export const FirmwareInfo = z.object({
	name: z.string(),
	version: z.string(),
	target: z.string(),
})
export type FirmwareInfo = z.infer<typeof FirmwareInfo>

export const Status = z.object({
	armed: z.boolean(),
	batteryVoltage: z.number().nullable(),
	rssiDb: z.number().nullable(),
})
export type Status = z.infer<typeof Status>

export const GpsInfo = z.object({
	sats: z.number().nullable(),
	fix: z.boolean().nullable(),
	lat: z.number().nullable(),
	lon: z.number().nullable(),
})
export type GpsInfo = z.infer<typeof GpsInfo>

export const Port = z.object({
	id: z.string(),
	serialRx: z.boolean(),
	telemetry: z.boolean(),
	peripherals: z.array(z.string()),
})
export type Port = z.infer<typeof Port>

export const Mode = z.object({ name: z.string(), aux: z.string(), range: z.tuple([z.number(), z.number()]) })
export type Mode = z.infer<typeof Mode>

export const Pid = z.object({ p: z.number(), i: z.number(), d: z.number() })
export type Pid = z.infer<typeof Pid>

export const ReceiverChannel = z.object({ name: z.string(), value: z.number() })
export type ReceiverChannel = z.infer<typeof ReceiverChannel>

// API functions
export const api = {
	getFirmware: async (): Promise<FirmwareInfo> => {
		const res = await http.get('/firmware')
		return FirmwareInfo.parse(res.data)
	},
	getStatus: async (): Promise<Status> => {
		const res = await http.get('/status')
		return Status.parse(res.data)
	},
	getGps: async (): Promise<GpsInfo> => {
		const res = await http.get('/gps')
		return GpsInfo.parse(res.data)
	},
	getPorts: async (): Promise<Port[]> => {
		const res = await http.get('/ports')
		return z.array(Port).parse(res.data)
	},
	savePorts: async (ports: Port[]): Promise<void> => {
		await http.put('/ports', ports)
	},
	getModes: async (): Promise<Mode[]> => {
		const res = await http.get('/modes')
		return z.array(Mode).parse(res.data)
	},
	saveModes: async (modes: Mode[]): Promise<void> => {
		await http.put('/modes', modes)
	},
	getPid: async (): Promise<Pid> => {
		const res = await http.get('/pid')
		return Pid.parse(res.data)
	},
	savePid: async (pid: Pid): Promise<void> => {
		await http.put('/pid', pid)
	},
	getReceiver: async (): Promise<ReceiverChannel[]> => {
		const res = await http.get('/receiver')
		return z.array(ReceiverChannel).parse(res.data)
	},
	sendCli: async (cmds: string): Promise<{ output: string }> => {
		const res = await http.post('/cli', { commands: cmds })
		return z.object({ output: z.string() }).parse(res.data)
	},
}

// Suggested REST API endpoints for backend:
// GET    /firmware -> { name, version, target }
// GET    /status   -> { armed, batteryVoltage, rssiDb }
// GET    /gps      -> { sats, fix, lat, lon }
// GET    /ports    -> Port[]
// PUT    /ports    -> Port[]
// GET    /modes    -> Mode[]
// PUT    /modes    -> Mode[]
// GET    /pid      -> Pid
// PUT    /pid      -> Pid
// GET    /receiver -> ReceiverChannel[]
// POST   /cli      -> { output }