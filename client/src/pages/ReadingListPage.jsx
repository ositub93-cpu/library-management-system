import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

export default function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList()

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">My Reading List</h1>
        {readingList.length > 0 && (
          <button
            type="button"
            onClick={clearList}
            className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-700 hover:bg-red-50"
          >
            Clear list
          </button>
        )}
      </div>

      {readingList.length === 0 ? (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-slate-600">Your reading list is empty.</p>
          <Link to="/" className="mt-3 inline-block text-sm font-medium text-indigo-700 hover:underline">
            Browse books
          </Link>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {readingList.map((book) => (
            <article key={book.id ?? book.bookId} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">{book.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{book.author}</p>
              {book.genre?.name && (
                <p className="mt-2 text-xs text-slate-500">{book.genre.name}</p>
              )}
              <button
                type="button"
                onClick={() => removeBook(book.id ?? book.bookId)}
                className="mt-4 rounded border border-red-200 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50"
              >
                Remove
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
