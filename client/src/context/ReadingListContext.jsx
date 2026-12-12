import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const ReadingListContext = createContext(null)
const STORAGE_KEY = 'readingList'

function loadReadingList() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      const book = action.payload
      if (!book) return state
      const id = book.id ?? book.bookId
      if (state.some((item) => (item.id ?? item.bookId) === id)) return state
      return [...state, book]
    }
    case 'REMOVE_BOOK': {
      const id = action.payload?.id ?? action.payload
      return state.filter((book) => (book.id ?? book.bookId) !== id)
    }
    case 'CLEAR_LIST':
      return []
    default:
      return state
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    loadReadingList,
  )

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList))
    } catch {
      // Keep the in-memory reading list usable if browser storage is unavailable.
    }
  }, [readingList])

  const value = useMemo(
    () => ({
      readingList,
      count: readingList.length,
      dispatch,
      addBook: (book) => dispatch({ type: 'ADD_BOOK', payload: book }),
      removeBook: (id) => dispatch({ type: 'REMOVE_BOOK', payload: id }),
      clearList: () => dispatch({ type: 'CLEAR_LIST' }),
    }),
    [readingList],
  )

  return (
    <ReadingListContext.Provider value={value}>
      {children}
    </ReadingListContext.Provider>
  )
}

export function useReadingList() {
  const context = useContext(ReadingListContext)
  if (!context) {
    throw new Error('useReadingList must be used inside ReadingListProvider')
  }
  return context
}
