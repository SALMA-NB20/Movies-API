import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import './SearchBar.css'

export default function SearchBar() {
	const [query, setQuery] = useState('')
	const navigate = useNavigate()
	const location = useLocation()
	const { t } = useTranslation()

	function onSubmit(e) {
		e.preventDefault()
		const params = new URLSearchParams(location.search)
		if (query.trim()) {
			params.set('q', query.trim())
		} else {
			params.delete('q')
		}
		navigate({ pathname: location.pathname, search: params.toString() })
	}

	return (
		<form className="search" onSubmit={onSubmit} role="search">
			<input
				type="search"
				placeholder={t('search.placeholder')}
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				aria-label={t('search.placeholder')}
			/>
			<button type="submit">{t('search.button')}</button>
		</form>
	)
}
