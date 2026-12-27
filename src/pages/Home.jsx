import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const stats = [['1964', 'EEE Department est.'], ['4', 'Events'], ['7', 'Workshops'], ['1', 'Hackathon']]
const tiles = [['Activities', 'Events, workshops and hackathon'], ['Schedule', 'Day by day plan'], ['Tronicals', 'EEEA magazine'], ['Team', 'People building Currents']]
const mission = [
  'Empowering students and professionals with state-of-the-art knowledge and technological skills.',
  'Enabling industries to adopt effective solutions in energy areas through research and consultancy.',
  'Evolving appropriate sustainable technologies for rural needs.',
]
const box = 'rounded-2xl border border-slate-700 bg-slate-900/60 p-6 backdrop-blur-sm'
const Reveal = ({ children, className = '' }) => (
  <motion.section className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
    {children}
  </motion.section>
)

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 py-12">
      <section className="grid items-center gap-12 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <p className="text-sm tracking-[0.3em] text-emerald-400">MICROELECTRONICS IN MEDICINE</p>
          <h1 className="mt-4 bg-gradient-to-r from-sky-300 to-emerald-400 bg-clip-text text-5xl font-extrabold text-transparent sm:text-7xl">CURRENTS '26</h1>
          <p className="mt-4 text-lg text-slate-300">The annual technical symposium of NIT Trichy</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Link to="/activities" className="rounded-lg bg-sky-500 px-6 py-3 font-semibold text-slate-950">Browse Events</Link>
            <a href="#about" className="rounded-lg border border-sky-500 px-6 py-3">About Us</a>
          </div>
        </div>
        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity }}
          className="mx-auto flex h-64 w-64 items-center justify-center rounded-3xl border-4 border-dashed border-sky-800 bg-slate-900/70 shadow-[0_0_60px_#f59e0b33] sm:h-80 sm:w-80">
          <img src="/logo.png" alt="Currents logo" className="h-40 w-40 object-contain sm:h-52 sm:w-52" />
        </motion.div>
      </section>

      <Reveal className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(([n, label]) => (
          <div key={label} className={`${box} text-center`}>
            <p className="text-4xl font-extrabold text-sky-400">{n}</p>
            <p className="mt-1 text-sm text-slate-400">{label}</p>
          </div>
        ))}
      </Reveal>

      <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map(([name, text]) => (
          <Link key={name} to={`/${name.toLowerCase()}`} className={box}>
            <h3 className="text-xl font-bold text-sky-300">{name} →</h3>
            <p className="mt-2 text-sm text-slate-400">{text}</p>
          </Link>
        ))}
      </Reveal>

      <div id="about" className="scroll-mt-24">
        <Reveal className="grid gap-8 lg:grid-cols-3">
          <h2 className="text-4xl font-extrabold text-sky-400">About Us</h2>
          <div className="space-y-4 leading-relaxed lg:col-span-2">
            <p>Incepted in the 1990s, CURRENTS has evolved into the flagship annual technical symposium of NIT Trichy. Organized by the Electrical and Electronics Engineering Association (EEEA), it is a dynamic platform where theoretical engineering meets cutting-edge industry application through innovative events, state-of-the-art workshops, and expert guest lectures.</p>
            <p>Rooted in the prestigious EEE Department (est. 1964)—a recognized center of excellence in Electrical Energy Systems—our mission is to empower the next generation of engineers, drive sustainable research, and bridge the gap between academic brilliance and real-world technology.</p>
          </div>
        </Reveal>
      </div>

      <Reveal className="border-y border-slate-700 py-10 text-center">
        <h2 className="text-2xl font-bold text-emerald-400">Our Vision</h2>
        <p className="mx-auto mt-4 max-w-3xl text-xl sm:text-2xl">To be a centre of excellence in Electrical Energy Systems, consistently setting the standard for innovation, research, and technical education.</p>
      </Reveal>

      <Reveal>
        <h2 className="mb-6 text-center text-3xl font-bold text-sky-400">Our Mission</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {mission.map((m, i) => (
            <div key={m} className={box}>
              <p className="text-3xl font-extrabold text-sky-800">0{i + 1}</p>
              <p className="mt-3">{m}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  )
}