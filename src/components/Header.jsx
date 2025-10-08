import { Link, NavLink } from 'react-router-dom'
import SearchBar from './SearchBar'
import LanguageSwitcher from './LanguageSwitcher'
import { useTranslation } from 'react-i18next'
import './Header.css'

export default function Header() {
	const { t } = useTranslation()
	return (
		<header className="header">
			<div className="header__inner">
				<Link to="/" className="brand">{t('brand')}</Link>
				<nav className="nav">
					<NavLink to="/" end>{t('nav.home')}</NavLink>
					<NavLink to="/films">{t('nav.movies')}</NavLink>
					<NavLink to="/series">{t('nav.series')}</NavLink>
				</nav>
				<SearchBar />
				<LanguageSwitcher />
			</div>
		</header>
	)
}
