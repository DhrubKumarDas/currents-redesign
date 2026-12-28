import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'
import { getRegistrations, saveRegistrations } from '../registrations'

export default function RegisterButton({ title }) {
  const [user, setUser] = useState(null)
  const [done, setDone] = useState(false)
  const go = useNavigate()

  useEffect(() => onAuthStateChanged(auth, u => {
    setUser(u)
    setDone(u ? getRegistrations(u.uid).includes(title) : false)
  }), [title])

  const toggle = () => {
    if (!user) return go('/login')
    const rest = getRegistrations(user.uid).filter(t => t !== title)
    saveRegistrations(user.uid, done ? rest : [...rest, title])
    setDone(!done)
  }

  return (
    <button onClick={toggle} className={`w-full rounded-lg border border-sky-500 py-2 font-semibold ${done ? '' : 'bg-sky-500 text-slate-950'}`}>
      {done ? 'Registered ✓ (tap to cancel)' : 'Register'}
    </button>
  )
}