import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import BookDetail from './pages/BookDetail'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center px-4 py-4">
          <Link to="/" className="text-xl font-bold text-indigo-700">
            Library Catalogue
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route
            path="*"
            element={<p className="text-slate-600">Page not found.</p>}
          />
        </Routes>
      </main>
    </div>
  )
}