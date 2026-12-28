import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'

const dates = ['26th March', '27th March', '28th March']
const box = 'rounded-2xl border border-slate-700 bg-slate-900/60 p-6 backdrop-blur-sm'
const input = 'mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 p-3'
const chip = 'cursor-pointer rounded-lg border border-slate-700 px-4 py-2 has-checked:border-sky-400 has-checked:bg-sky-500 has-checked:text-slate-950'

function Chips({ label, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-2">{label} *</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(o => (
          <label key={o} className={chip}>
            <input type="radio" name={name} value={o} required className="sr-only"
              checked={value === undefined ? undefined : value === o}
              onChange={() => onChange?.(o)} />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function Accommodation() {
  const [user, setUser] = useState()
  const [date, setDate] = useState(dates[0])
  const [days, setDays] = useState(1)
  const [saved, setSaved] = useState(false)
  useEffect(() => onAuthStateChanged(auth, setUser), [])

  if (user === undefined) return <p className="p-8 text-center">Loading...</p>
  if (!user) return <Navigate to="/login" replace />

  const maxDays = dates.length - dates.indexOf(date)
  const dayOptions = [1, 2, 3].slice(0, maxDays)

  const pickDate = d => {
    setDate(d)
    setDays(current => Math.min(current, dates.length - dates.indexOf(d)))
  }
  const submit = e => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    try {
      localStorage.setItem(`stay-${user.uid}`, JSON.stringify({ ...data, date, days }))
      setSaved(true)
    } catch { alert('Could not save on this device.') }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-center text-4xl font-extrabold text-sky-400 sm:text-5xl">Accommodation</h1>
      <p className="mt-3 text-center text-slate-400">Plan your stay for Currents '26, 26th to 28th March</p>
      <form onSubmit={submit} onChange={() => setSaved(false)} className={`${box} mt-10 space-y-5`}>
        <label className="block">Name *<input name="name" required defaultValue={user.displayName || ''} className={input} /></label>
        <label className="block">Phone *<input name="phone" type="tel" required pattern="[0-9]{10}" title="10-digit number" className={input} /></label>
        <Chips label="Gender" name="gender" options={['Male', 'Female']} />
        <Chips label="Check-in date" name="date" options={dates} value={date} onChange={pickDate} />
        <Chips label="Number of days" name="days" options={dayOptions} value={days} onChange={setDays} />
        <label className="block">Check-in time *<input name="time" type="time" required defaultValue="18:00" className={input} /></label>
        <p className="border-t border-slate-700 pt-4 text-slate-300">Your stay: {date} · {days} day(s)</p>
        <button className="w-full rounded-lg bg-sky-500 py-3 font-semibold text-slate-950">Save request</button>
        <p className="text-xs text-slate-400">Saved on this device only. This is not a confirmed booking.</p>
        {saved && <p className="text-emerald-400">Saved ✓ <Link to="/dashboard" className="underline">View dashboard</Link></p>}
      </form>
    </div>
  )
}