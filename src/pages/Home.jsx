import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getPopular } from '../services/tmdb'
import Card from '../components/Card'
import Loader from '../components/Loader'
import './Pages.css'

export default function Home() {
	const [type, setType] = useState('movie')
	const [items, setItems] = useState([])
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState(null)
	const location = useLocation()
	const { t, i18n } = useTranslation()

	const query = useMemo(() => new URLSearchParams(location.search).get('q') || '', [location.search])

	useEffect(() => {
		let active = true
		async function load() {
			setLoading(true)
			setError(null)
			try {
				const data = await getPopular(type, i18n.language)
				if (!active) return
				setItems(data.results || [])
			} catch (e) {
				if (!active) return
				setError(t('error.loading'))
			} finally {
				if (active) setLoading(false)
			}
		}
		load()
		return () => {
			active = false
		}
	}, [type, i18n.language, t])

	const filtered = useMemo(() => {
		if (!query) return items
		return items.filter((it) => (it.title || it.name || '').toLowerCase().includes(query.toLowerCase()))
	}, [items, query])

	return (
		<section className="page">
			<div className="toolbar">
				<button className={type === 'movie' ? 'active' : ''} onClick={() => setType('movie')}>{t('toggle.movies')}</button>
				<button className={type === 'tv' ? 'active' : ''} onClick={() => setType('tv')}>{t('toggle.series')}</button>
			</div>
			{loading ? (
				<Loader />
			) : error ? (
				<p className="error">{error}</p>
			) : (
				<div className="grid">
					{filtered.map((item) => (
						<Card key={item.id} item={item} type={type} />
					))}
				</div>
			)}
		</section>
	)
}
