import { Link } from 'react-router-dom'

const mission = [
  'Empowering students and professionals with state-of-the-art knowledge and technological skills.',
  'Enabling industries to adopt effective solutions in energy areas through research and consultancy.',
  'Evolving appropriate sustainable technologies for rural needs.',
]
const card = 'rounded-xl border border-slate-800 bg-slate-900 p-6'
const heading = 'mb-3 text-2xl font-bold text-sky-400'
const grid = { backgroundImage: 'linear-gradient(#38bdf814 1px, transparent 1px), linear-gradient(90deg, #38bdf814 1px, transparent 1px)', backgroundSize: '40px 40px' }

export default function Home() {
  return (
    <>
      <section style={grid} className="px-4 py-20 text-center">
        <img src="/logo.png" alt="Currents logo" className="mx-auto mb-6 h-28" />
        <h1 className="text-5xl font-extrabold sm:text-7xl">CURRENTS '26</h1>
        <p className="mt-4 text-lg tracking-widest text-sky-300">MICROELECTRONICS IN MEDICINE</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/activities" className="rounded-lg bg-sky-500 px-6 py-3 font-semibold text-slate-950">Browse Events</Link>
          <a href="#about" className="rounded-lg border border-sky-500 px-6 py-3">About Us</a>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-12">
        <section id="about" className={`${card} scroll-mt-24 space-y-4 leading-relaxed`}>
          <h2 className={heading}>About Us</h2>
          <p>Incepted in the 1990s, CURRENTS has evolved into the flagship annual technical symposium of NIT Trichy. Organized by the Electrical and Electronics Engineering Association (EEEA), it is a dynamic platform where theoretical engineering meets cutting-edge industry application through innovative events, state-of-the-art workshops, and expert guest lectures.</p>
          <p>Rooted in the prestigious EEE Department (est. 1964)—a recognized center of excellence in Electrical Energy Systems—our mission is to empower the next generation of engineers, drive sustainable research, and bridge the gap between academic brilliance and real-world technology.</p>
        </section>
        <div className="grid gap-6 md:grid-cols-2">
          <section className={card}>
            <h2 className={heading}>Our Vision</h2>
            <p>To be a centre of excellence in Electrical Energy Systems, consistently setting the standard for innovation, research, and technical education.</p>
          </section>
          <section className={card}>
            <h2 className={heading}>Our Mission</h2>
            <ul className="list-disc space-y-2 pl-5">
              {mission.map(m => <li key={m}>{m}</li>)}
            </ul>
          </section>
        </div>
      </div>
    </>
  )
}