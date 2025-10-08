import axios from 'axios'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BEARER = import.meta.env.VITE_TMDB_BEARER
const API_BASE = 'https://api.themoviedb.org/3'

if (!API_KEY && !BEARER) {
	// eslint-disable-next-line no-console
	console.warn('[TMDb] Missing credentials. Set VITE_TMDB_API_KEY (v3) or VITE_TMDB_BEARER (v4) in .env')
}

const client = axios.create({
	baseURL: API_BASE,
	headers: BEARER
		? { Authorization: `Bearer ${BEARER}` }
		: undefined,
	params: BEARER
		? {}
		: { api_key: API_KEY }
})

function langParams(language) {
	return language ? { language } : {}
}

export async function getPopular(type, language) {
	const { data } = await client.get(`/${type}/popular`, { params: { ...langParams(language) } })
	return data
}

export async function searchMulti(query, language) {
	const { data } = await client.get('/search/multi', { params: { query, ...langParams(language) } })
	return data
}

export async function getDetails(type, id, language) {
	const { data } = await client.get(`/${type}/${id}`, { params: { ...langParams(language) } })
	return data
}

export async function getVideos(type, id, language) {
	const { data } = await client.get(`/${type}/${id}/videos`, { params: { ...langParams(language) } })
	return data
}
