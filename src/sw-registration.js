// Registers the service worker provided by vite-plugin-pwa
// Import this once in your app entry if needed (auto by plugin with registerType: 'autoUpdate')
import { registerSW } from 'virtual:pwa-register'

export const registerServiceWorker = () => {
	registerSW({
		onNeedRefresh() {},
		onOfflineReady() {}
	})
}
