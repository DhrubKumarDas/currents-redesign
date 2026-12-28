import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'
import { getRegistrations } from '../registrations'

const box = 'rounded-2xl border border-slate-700 bg-slate-900/60 p-6 backdrop-blur-sm'

export default function Dashboard() {
  const [user, setUser] = useState()
  const [, refresh] = useState(0)
  useEffect(() => onAuthStateChanged(auth, setUser), [])

  if (user === undefined) return <p className="p-8 text-center">Loading...</p>
  if (!user) return <Navigate to="/login" replace />
  const name = user.displayName || user.email.split('@')[0]
  const stay = JSON.parse(localStorage.getItem(`stay-${user.uid}`) || 'null')
  const regs = getRegistrations(user.uid)

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-12">
      <div className={`${box} flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left`}>
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-sky-500 text-3xl font-bold text-slate-950">{name[0].toUpperCase()}</div>
        <div className="min-w-0">
          <p className="text-sm text-emerald-400">Welcome back</p>
          <h1 className="break-words text-3xl font-extrabold">{name}</h1>
          <p className="break-all text-slate-400">{user.email}</p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className={box}>
        <h2 className="text-xl font-bold text-sky-400">🏠 Accommodation</h2>
        <p className="mt-3 text-slate-400">{stay ? `Requested: ${stay.date}, ${stay.days} day(s) (not confirmed)` : 'No accommodation details yet.'}</p>
        {stay && (
            <button onClick={() => { localStorage.removeItem(`stay-${user.uid}`); refresh(n => n + 1) }}
            className="mt-4 rounded-lg border border-red-400 px-3 py-1 text-sm text-red-300">
            Cancel request
            </button>
        )}
        </div>
        <div className={box}>
          <h2 className="text-xl font-bold text-sky-400">📘 Registered Activities</h2>
          {regs.length ? <ul className="mt-3 list-disc pl-5">{regs.map(r => <li key={r}>{r}</li>)}</ul> : <p className="mt-3 text-slate-400">You haven't registered for anything yet.</p>}
          <Link to="/activities" className="mt-4 inline-block rounded-lg border border-sky-500 px-4 py-2">Explore Activities</Link>
        </div>
      </div>
    </div>
  )
}