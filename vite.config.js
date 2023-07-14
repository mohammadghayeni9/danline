import { fileURLToPath, URL } from 'node:url'
import { VitePWA } from 'vite-plugin-pwa'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import svgLoader from 'vite-svg-loader'

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [
		vue(),
		svgLoader(),
		VitePWA({
			registerType: 'autoUpdate',
			workbox: {
				cleanupOutdatedCaches: false
			},
			includeAssets: ['danline.png'],
			manifest: {
				name: 'برنامه کاربردی دانلاین',
				short_name: 'دانلاین',
				description: 'دانشجوی همیشه آنلاین',
				theme_color: '#ffffff',
				icons: [
					{
						"src": "assets/icons/icon-48x48.png",
						"sizes": "48x48",
						"type": "image/png",
						"purpose": "maskable any"
					},
					{
						"src": "assets/icons/icon-72x72.png",
						"sizes": "72x72",
						"type": "image/png",
						"purpose": "maskable any"
					},
					{
						"src": "assets/icons/icon-96x96.png",
						"sizes": "96x96",
						"type": "image/png",
						"purpose": "maskable any"
					},
					{
						"src": "assets/icons/icon-128x128.png",
						"sizes": "128x128",
						"type": "image/png",
						"purpose": "maskable any"
					},
					{
						"src": "assets/icons/icon-144x144.png",
						"sizes": "144x144",
						"type": "image/png",
						"purpose": "maskable any"
					},
					{
						"src": "assets/icons/icon-152x152.png",
						"sizes": "152x152",
						"type": "image/png",
						"purpose": "maskable any"
					},
					{
						"src": "assets/icons/icon-192x192.png",
						"sizes": "192x192",
						"type": "image/png",
						"purpose": "maskable any"
					},
					{
						"src": "assets/icons/icon-384x384.png",
						"sizes": "384x384",
						"type": "image/png",
						"purpose": "maskable any"
					},
					{
						"src": "assets/icons/icon-512x512.png",
						"sizes": "512x512",
						"type": "image/png",
						"purpose": "maskable any"
					}
				]		
			}
		})
	],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url))
		}
	}
})
