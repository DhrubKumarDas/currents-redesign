import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../firebase'

const links = ['Activities', 'Tronicals', 'Team', 'Schedule', 'Instructions', 'Accommodation']
const style = ({ isActive }) => `block rounded-lg px-4 py-3 lg:p-0 ${isActive ? 'bg-slate-800 text-sky-400 lg:bg-transparent' : 'hover:text-sky-300'}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState(null)
  const go = useNavigate()
  const close = () => setOpen(false)
  useEffect(() => onAuthStateChanged(auth, setUser), [])

  return (
    <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link to="/" onClick={close} className="text-xl font-bold text-sky-400">CURRENTS '26</Link>
        <button className="h-10 w-10 rounded-lg border border-slate-700 text-xl lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? '✕' : '☰'}
        </button>
        <div className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[75vh] flex-col gap-1 overflow-y-auto border-b border-slate-700 bg-slate-950 p-4 shadow-2xl lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-4 lg:overflow-visible lg:border-0 lg:p-0 lg:shadow-none`}>
          {links.map(l => <NavLink key={l} to={`/${l.toLowerCase()}`} onClick={close} className={style}>{l}</NavLink>)}
          {user ? (
            <>
              <NavLink to="/dashboard" onClick={close} className={style} title={user.email}>
                👤 {user.displayName || user.email.split('@')[0]}
              </NavLink>
              <button onClick={() => { close(); signOut(auth).then(() => go('/')) }} className="mt-2 rounded-lg border border-sky-500 px-4 py-2 lg:mt-0 lg:py-1">Logout</button>
            </>
          ) : (
            <NavLink to="/login" onClick={close} className="mt-2 block rounded-lg border border-sky-500 px-4 py-2 text-center lg:mt-0 lg:py-1">Login</NavLink>
          )}
        </div>
      </nav>
    </header>
  )
}