import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import BookDetail from './pages/BookDetail'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import { ReadingListProvider } from './context/ReadingListContext'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import SpaceBookingPage from './pages/SpaceBookingPage'
import ReadingListPage from './pages/ReadingListPage'

export default function App() {
  return (
    <ReadingListProvider>
      <div className="min-h-screen bg-slate-100">
        <Navbar />
        <main className="mx-auto max-w-5xl px-4 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/reading-list" element={<ReadingListPage />} />
            <Route
              path="/spaces/book"
              element={
                <ProtectedRoute>
                  <SpaceBookingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="*"
              element={<p className="text-slate-600">Page not found.</p>}
            />
          </Routes>
        </main>
      </div>
    </ReadingListProvider>
  )
}