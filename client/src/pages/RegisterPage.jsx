import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

export default function RegisterPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const response = await api.post('/auth/register', form)
      const { access_token: token, user } = response.data
      if (!token) throw new Error('The server did not return an access token.')
      localStorage.setItem('token', token)
      if (user) localStorage.setItem('user', JSON.stringify(user))
      navigate('/', { replace: true })
    } catch (err) {
      const message = err.response?.data?.message
      setError(Array.isArray(message) ? message.join(', ') : message || err.message || 'Unable to register.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-md rounded-xl bg-white p-6 shadow">
      <h1 className="mb-2 text-2xl font-bold text-slate-900">Create an account</h1>
      <p className="mb-6 text-sm text-slate-600">Register as a library patron.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-left text-sm font-medium text-slate-700">
          Email
          <input name="email" type="email" autoComplete="email" required value={form.email}
            onChange={handleChange} className="mt-1 w-full rounded border p-2" />
        </label>
        <label className="block text-left text-sm font-medium text-slate-700">
          Password (at least 8 characters)
          <input name="password" type="password" autoComplete="new-password" minLength={8} maxLength={72} required value={form.password}
            onChange={handleChange} className="mt-1 w-full rounded border p-2" />
        </label>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={loading} className="w-full rounded bg-indigo-700 px-4 py-2 font-semibold text-white disabled:opacity-60">
          {loading ? 'Creating account…' : 'Register'}
        </button>
      </form>
      <p className="mt-4 text-sm text-slate-600">Already registered? <Link to="/login" className="text-indigo-700 underline">Log in</Link>.</p>
    </section>
  )
}
