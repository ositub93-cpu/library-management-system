import { useState } from 'react'

const spaces = [
  { value: 'study-room', label: 'Study Room' },
  { value: 'discussion-room', label: 'Discussion Room' },
  { value: 'computer-lab', label: 'Computer Lab' },
  { value: 'reading-hall', label: 'Reading Hall' },
]

export default function SpaceBookingPage() {
  const [form, setForm] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  })
  const [notice, setNotice] = useState('')

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setNotice('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (form.startTime >= form.endTime) {
      setNotice('End time must be later than start time.')
      return
    }
    setNotice('Your booking details are valid. The current API does not yet provide a space-booking endpoint, so this request has not been sent to the server.')
  }

  return (
    <section className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow">
      <h1 className="mb-2 text-2xl font-bold text-slate-900">Book a library space</h1>
      <p className="mb-6 text-sm text-slate-600">Choose a space and the time you would like to use it.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-left text-sm font-medium text-slate-700">
          Space
          <select name="space" required value={form.space} onChange={handleChange} className="mt-1 w-full rounded border p-2">
            <option value="">Select a space</option>
            {spaces.map((space) => <option key={space.value} value={space.value}>{space.label}</option>)}
          </select>
        </label>
        <label className="block text-left text-sm font-medium text-slate-700">
          Date
          <input name="date" type="date" required min={new Date().toLocaleDateString('en-CA')} value={form.date}
            onChange={handleChange} className="mt-1 w-full rounded border p-2" />
        </label>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block text-left text-sm font-medium text-slate-700">
            Start time
            <input name="startTime" type="time" required value={form.startTime} onChange={handleChange}
              className="mt-1 w-full rounded border p-2" />
          </label>
          <label className="block text-left text-sm font-medium text-slate-700">
            End time
            <input name="endTime" type="time" required value={form.endTime} onChange={handleChange}
              className="mt-1 w-full rounded border p-2" />
          </label>
        </div>
        {notice && <p role="status" className="text-sm text-slate-700">{notice}</p>}
        <button type="submit" className="w-full rounded bg-indigo-700 px-4 py-2 font-semibold text-white">
          Check booking details
        </button>
      </form>
    </section>
  )
}
