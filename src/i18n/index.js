import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import ar from './locales/ar.json'
import en from './locales/en.json'
import fr from './locales/fr.json'

const saved = localStorage.getItem('moviebox_lang')
const fallbackLng = 'fr'
const lng = saved || fallbackLng

i18n
	.use(initReactI18next)
	.init({
		resources: { ar: { translation: ar }, en: { translation: en }, fr: { translation: fr } },
		lng,
		fallbackLng,
		interpolation: { escapeValue: false }
	})

export function setLanguage(lang) {
	i18n.changeLanguage(lang)
	localStorage.setItem('moviebox_lang', lang)
	const html = document.documentElement
	html.lang = lang
	html.dir = lang === 'ar' ? 'rtl' : 'ltr'
}

export default i18n
