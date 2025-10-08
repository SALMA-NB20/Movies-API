import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getDetails, getVideos } from '../services/tmdb'
import Loader from '../components/Loader'
import './Detail.css'

const IMG = 'https://image.tmdb.org/t/p/w500'

export default function Detail() {
	const { type, id } = useParams()
	const { t, i18n } = useTranslation()
	const [item, setItem] = useState(null)
	const [videoKey, setVideoKey] = useState(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState(null)

	useEffect(() => {
		let active = true
		async function load() {
			setLoading(true)
			setError(null)
			try {
				const data = await getDetails(type, id, i18n.language)
				const vids = await getVideos(type, id, i18n.language)
				if (!active) return
				setItem(data)
				const trailer = (vids.results || []).find((v) => v.site === 'YouTube' && v.type === 'Trailer')
				setVideoKey(trailer?.key || null)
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
	}, [type, id, i18n.language, t])

	if (loading) return <Loader />
	if (error) return <p className="error">{error}</p>
	if (!item) return null

	const title = item.title || item.name
	const poster = item.poster_path ? IMG + item.poster_path : ''
	const rating = item.vote_average ? item.vote_average.toFixed(1) : '—'
	const genres = (item.genres || []).map((g) => g.name).join(', ')

	return (
		<section className="detail">
			{poster && <img className="detail__poster" src={poster} alt={title} />}
			<div className="detail__content">
				<h1>{title}</h1>
				<p className="detail__genres">{t('genres')}: {genres}</p>
				<p className="detail__rating">⭐ {t('rating')}: {rating}</p>
				<p className="detail__overview">{t('overview')}: {item.overview}</p>
				{videoKey && (
					<div className="detail__video">
						<iframe
							title={t('trailer')}
							width="100%"
							height="400"
							src={`https://www.youtube.com/embed/${videoKey}`}
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
							allowFullScreen
						/>
					</div>
				)}
			</div>
		</section>
	)
}
