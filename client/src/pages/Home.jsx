import { useEffect, useState } from 'react'
import { getBooks, getGenres } from '../api'
import BookCard from '../components/BookCard'
import GenreFilter from '../components/GenreFilter'
import SearchBar from '../components/SearchBar'
import useDebounce from '../hooks/useDebounce'

const PAGE_SIZE = 12

export default function Home() {
  const [books, setBooks] = useState([])
  const [meta, setMeta] = useState(null)
  const [genres, setGenres] = useState([])
  const [genreId, setGenreId] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const debouncedSearch = useDebounce(search, 400)

  // Genres are loaded once, for the filter dropdown.
  useEffect(() => {
    getGenres().then(setGenres).catch(() => {})
  }, [])

  // Books reload when the page, the genre or the debounced search changes.
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')
    getBooks({
      page,
      limit: PAGE_SIZE,
      genreId: genreId || undefined,
      search: debouncedSearch.trim() || undefined,
    })
      .then((res) => {
        if (cancelled) return
        setBooks(res.data)
        setMeta(res.meta)
      })
      .catch(() => {
        if (!cancelled) setError('Could not load books. Is the API running?')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [page, genreId, debouncedSearch])

  const changeGenre = (value) => {
    setGenreId(value)
    setPage(1)
  }
  const changeSearch = (value) => {
    setSearch(value)
    setPage(1)
  }
  const clearFilters = () => {
    setGenreId('')
    setSearch('')
    setPage(1)
  }
  const filtered = genreId !== '' || search.trim() !== ''

  return (
    <section>
      <h1 className="text-2xl font-bold text-slate-900">Books</h1>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchBar value={search} onChange={changeSearch} />
        <GenreFilter genres={genres} value={genreId} onChange={changeGenre} />
        {filtered && (
          <button
            onClick={clearFilters}
            className="text-sm text-indigo-700 hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>
      )}
      {loading && !error && <p className="mt-4 text-slate-500">Loading books...</p>}

      {!loading && !error && books.length === 0 && (
        <p className="mt-4 text-slate-500">No books match your search.</p>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      {meta && meta.totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => setPage((p) => p - 1)}
            disabled={page <= 1}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-sm text-slate-600">
            Page {meta.page} of {meta.totalPages} ({meta.total} books)
          </span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={page >= meta.totalPages}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </section>
  )
}