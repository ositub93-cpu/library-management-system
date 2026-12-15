import { Link, useNavigate } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

export default function Navbar() {
  const { count } = useReadingList()
  const navigate = useNavigate()
  const isAuthenticated = Boolean(localStorage.getItem('token'))

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="text-xl font-bold text-indigo-700">
          Library Catalogue
        </Link>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Link to="/" className="text-slate-700 hover:text-indigo-700">Books</Link>
          <Link to="/spaces/book" className="text-slate-700 hover:text-indigo-700">Book a Space</Link>
          <Link to="/reading-list" className="font-medium text-indigo-700 hover:underline" aria-live="polite">
            Reading list: {count}
          </Link>
          {isAuthenticated ? (
            <button type="button" onClick={handleLogout} className="font-medium text-slate-700">
              Log out
            </button>
          ) : (
            <>
              <Link to="/login" className="text-slate-700">Log in</Link>
              <Link to="/register" className="text-slate-700">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
