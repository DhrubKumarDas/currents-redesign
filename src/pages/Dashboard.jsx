import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../firebase'

const box = 'rounded-xl border border-slate-700 bg-slate-900/60 p-6'

export default function Dashboard() {
  const [user, setUser] = useState()
  useEffect(() => onAuthStateChanged(auth, setUser), [])

  if (user === undefined) return <p className="p-8 text-center">Loading...</p>
  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-12">
      <div className={box}>
        <h1 className="text-2xl font-bold">{user.displayName || 'Participant'}</h1>
        <p className="break-words text-slate-400">{user.email}</p>
      </div>
      <div className={box}>Accommodation: not connected in this demo</div>
      <div className={box}>Registered workshops: not connected in this demo</div>
      <button onClick={() => signOut(auth)} className="rounded-lg border border-sky-500 px-6 py-3">Log out</button>
    </div>
  )
}