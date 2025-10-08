import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/index.css'
import './i18n'
import { setLanguage } from './i18n'
import { registerServiceWorker } from './sw-registration'

const container = document.getElementById('root')
const root = createRoot(container)

// ensure initial lang/dir attributes
const saved = localStorage.getItem('moviebox_lang') || 'fr'
setLanguage(saved)

registerServiceWorker()

root.render(
	<React.StrictMode>
		<BrowserRouter>
			<App />
		</BrowserRouter>
	</React.StrictMode>
)
