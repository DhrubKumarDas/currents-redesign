import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = ['Activities', 'Tronicals', 'Team', 'Schedule', 'Instructions']
const external = [['Accommodation', 'accommodation'], ['Dashboard', 'dashboard'], ['Login', 'login']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between p-4">
        <Link to="/" onClick={close} className="text-xl font-bold text-sky-400">CURRENTS '26</Link>
        <button className="text-2xl lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        <div className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 lg:flex lg:w-auto lg:flex-row lg:pt-0`}>
          {links.map(l => (
            <NavLink key={l} to={`/${l.toLowerCase()}`} onClick={close}
              className={({ isActive }) => isActive ? 'text-sky-400' : 'hover:text-sky-300'}>{l}</NavLink>
          ))}
          {external.map(([name, path]) => (
            <a key={name} href={`https://currents.nitt.edu/${path}`} className="hover:text-sky-300">{name}</a>
          ))}
        </div>
      </nav>
    </header>
  )
}