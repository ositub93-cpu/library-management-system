import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBook } from '../api'

export default function BookDetail() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')
    setBook(null)
    getBook(id)
      .then((data) => {
        if (!cancelled) setBook(data)
      })
      .catch((err) => {
        if (cancelled) return
        setError(
          err.response?.status === 404
            ? 'Book not found.'
            : 'Could not load this book.',
        )
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [id])

  return (
    <section>
      <Link to="/" className="text-sm text-indigo-700 hover:underline">
        &larr; Back to catalogue
      </Link>

      {loading && <p className="mt-4 text-slate-500">Loading...</p>}
      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>
      )}

      {book && (
        <article className="mt-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
            {book.genre?.name}
          </span>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">{book.title}</h1>
          <p className="text-slate-600">by {book.author}</p>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-slate-500">ISBN</dt>
              <dd className="font-mono text-slate-900">{book.isbn}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Copies</dt>
              <dd className="text-slate-900">{book.totalCopies}</dd>
            </div>
          </dl>
        </article>
      )}
    </section>
  )
}