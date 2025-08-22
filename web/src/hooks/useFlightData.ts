import { useQuery } from '@tanstack/react-query'
import { api, FirmwareInfo, Status, GpsInfo } from '../api/client'

function mockWait(ms: number) { return new Promise((r) => setTimeout(r, ms)) }

export function useDashboardData() {
	const firmware = useQuery<FirmwareInfo>({
		queryKey: ['firmware'],
		queryFn: async () => {
			try { return await api.getFirmware() } catch {
				await mockWait(200)
				return { name: 'MockFlight', version: '0.0.1', target: 'MOCKF7' }
			}
		},
	})

	const status = useQuery<Status>({
		queryKey: ['status'],
		queryFn: async () => {
			try { return await api.getStatus() } catch {
				await mockWait(200)
				return { armed: false, batteryVoltage: 15.9, rssiDb: -55 }
			}
		},
		refetchInterval: 2000,
	})

	const gps = useQuery<GpsInfo>({
		queryKey: ['gps'],
		queryFn: async () => {
			try { return await api.getGps() } catch {
				await mockWait(200)
				return { sats: 9, fix: true, lat: 48.8566, lon: 2.3522 }
			}
		},
		refetchInterval: 5000,
	})

	return { firmware, status, gps }
}