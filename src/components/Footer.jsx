import './Footer.css'
import { useTranslation } from 'react-i18next'

export default function Footer() {
	const { t } = useTranslation()
	return (
		<footer className="footer">
			<p>© {new Date().getFullYear()} {t('brand')} • {t('by')}</p>
		</footer>
	)
}
