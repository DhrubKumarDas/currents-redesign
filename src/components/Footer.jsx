import { Link } from 'react-router-dom'
export default function Footer() {
  return (
    <footer className="border-t border-slate-800 p-6 text-center text-sm text-slate-400">
      <p>Where microelectronics advances medicine</p>
      <p className="my-2 flex flex-wrap justify-center gap-4">
        <a href="https://instagram.com/currents_nitt">Instagram</a>
        <a href="https://www.linkedin.com/company/currents-nitt/">LinkedIn</a>
        <a href="mailto:currents2k26@gmail.com">Email</a>
        <Link to="/contact-us">Contact Us</Link>
      </p>
      <p>© 2026 Currents, NIT Trichy. All rights reserved.</p>
    </footer>
  )
}