import { useTranslation } from 'react-i18next'
import { setLanguage } from '../i18n'

export default function LanguageSwitcher() {
	const { i18n } = useTranslation()
	function change(e) {
		setLanguage(e.target.value)
	}
	return (
		<select onChange={change} value={i18n.language} aria-label="Language">
			<option value="ar">العربية</option>
			<option value="en">English</option>
			<option value="fr">Français</option>
		</select>
	)
}
