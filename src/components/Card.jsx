import { Link } from 'react-router-dom'
import './Card.css'

const IMG = 'https://image.tmdb.org/t/p/w342'

export default function Card({ item, type }) {
	const poster = item.poster_path ? IMG + item.poster_path : ''
	const title = item.title || item.name
	const rating = item.vote_average ? item.vote_average.toFixed(1) : '—'

	return (
		<Link to={`/detail/${type}/${item.id}`} className="card">
			{poster ? <img src={poster} alt={title} loading="lazy" /> : <div className="card__placeholder" />}
			<div className="card__body">
				<h3 className="card__title">{title}</h3>
				<div className="card__meta">⭐ {rating}</div>
			</div>
		</Link>
	)
}
