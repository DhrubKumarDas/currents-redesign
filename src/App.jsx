import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Activities from './pages/Activities'
import Team from './pages/Team'
import Schedule from './pages/Schedule'
import Tronicals from './pages/Tronicals'
import Instructions from './pages/Instructions'
import Contact from './pages/Contact'
import Background from './components/Background'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Accommodation from './pages/Accommodation'

const Page = ({ title }) => <h1 className="p-8 text-3xl font-bold">{title}</h1>

function Fade({ children }) {
  const { pathname } = useLocation()
  return (
    <motion.div key={pathname} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      {children}
    </motion.div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col text-slate-100">
        <Background />
        <Navbar />
        <main className="flex-1">
          <Fade>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/activities" element={<Activities />} />
              <Route path="/tronicals" element={<Tronicals />} />
              <Route path="/team" element={<Team />} />
              <Route path="/schedule" element={<Schedule />} />
              <Route path="/instructions" element={<Instructions />} />
              <Route path="/contact-us" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/accommodation" element={<Accommodation />} />
              <Route path="*" element={<Page title="Page not found" />} />
            </Routes>
          </Fade>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}