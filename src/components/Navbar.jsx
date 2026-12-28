import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../firebase'

const links = ['Activities', 'Tronicals', 'Team', 'Schedule', 'Instructions']
const style = ({ isActive }) => isActive ? 'text-sky-400' : 'hover:text-sky-300'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState(null)
  const go = useNavigate()
  const close = () => setOpen(false)
  useEffect(() => onAuthStateChanged(auth, setUser), [])

  return (
    <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between p-4">
        <Link to="/" onClick={close} className="text-xl font-bold text-sky-400">CURRENTS '26</Link>
        <button className="text-2xl lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        <div className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:pt-0`}>
          {links.map(l => <NavLink key={l} to={`/${l.toLowerCase()}`} onClick={close} className={style}>{l}</NavLink>)}
          <a href="https://currents.nitt.edu/accommodation" className="hover:text-sky-300">Accommodation</a>
          {user ? (
            <>
              <NavLink to="/dashboard" onClick={close} className={style} title={user.email}>
                👤 {user.displayName || user.email.split('@')[0]}
              </NavLink>
              <button onClick={() => { close(); signOut(auth).then(() => go('/')) }} className="rounded-lg border border-sky-500 px-4 py-1">Logout</button>
            </>
          ) : (
            <NavLink to="/login" onClick={close} className={style}>Login</NavLink>
          )}
        </div>
      </nav>
    </header>
  )
}