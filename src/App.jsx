import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Movies from './pages/Movies'
import Series from './pages/Series'
import Detail from './pages/Detail'

export default function App() {
	return (
		<div className="app">
			<Header />
			<main className="container">
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/films" element={<Movies />} />
					<Route path="/series" element={<Series />} />
					<Route path="/detail/:type/:id" element={<Detail />} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Routes>
			</main>
			<Footer />
		</div>
	)
}
