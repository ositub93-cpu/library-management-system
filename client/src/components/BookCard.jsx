import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

export default function BookCard({ book }) {
  const { addBook, readingList } = useReadingList()
  const isSaved = readingList.some((item) => item.id === book.id)

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <Link to={`/books/${book.id}`} className="block">
        <span className="inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
          {book.genre?.name}
        </span>
        <h2 className="mt-2 text-lg font-semibold text-slate-900">{book.title}</h2>
        <p className="text-sm text-slate-600">{book.author}</p>
        <p className="mt-3 text-xs text-slate-500">{book.totalCopies} copies</p>
      </Link>
      <button
        type="button"
        disabled={isSaved}
        onClick={() => addBook(book)}
        className="mt-3 rounded border border-indigo-200 px-3 py-1 text-sm text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSaved ? 'Added to reading list' : 'Add to reading list'}
      </button>
    </article>
  )
}