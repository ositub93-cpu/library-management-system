import { Link } from 'react-router-dom'

export default function BookCard({ book }) {
  return (
    <Link
      to={`/books/${book.id}`}
      className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
    >
      <span className="inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
        {book.genre?.name}
      </span>
      <h2 className="mt-2 text-lg font-semibold text-slate-900">{book.title}</h2>
      <p className="text-sm text-slate-600">{book.author}</p>
      <p className="mt-3 text-xs text-slate-500">{book.totalCopies} copies</p>
    </Link>
  )
}