import { useState } from 'react'

const data = {
  Events: [
    { title: 'Ohm Raider 2.1', info: 'Saturday, 28th March · technical', desc: `` },
    { title: 'Colloquium', info: 'Sunday, 29th March · technical', desc: `` },
    { title: 'Dhruva', info: 'Sunday, 29th March · technical', desc: `` },
    { title: 'Lightning Feud', info: 'Saturday, 28th March · technical', desc: `` },
  ],
  Workshops: [
    { title: 'IRCTC Dismantled: The race for an online Train Ticket', info: 'Sunday, 29th March · Closed', desc: `` },
    { title: 'Arduino Based Gaming Console', info: 'Friday, 27th March · 4 members · Closed', desc: `` },
    { title: 'Neural Style Transfer', info: 'Saturday, 28th March · Closed', desc: `` },
    { title: 'Battery Modelling for Electrification using MATLAB', info: 'Saturday, 28th March · Closed', desc: `` },
    { title: 'From Logic to Silicon: Understanding the VLSI Design Flow and Its Real-World Applications', info: 'Saturday, 28th March · Closed', desc: `` },
    { title: 'Gen AI & AI Agents', info: 'Sunday, 29th March · Closed', desc: `` },
    { title: 'Cyber Security & Ethical Hacking', info: 'Saturday, 28th March · Closed', desc: `` },
  ],
  Hackathon: [
    { title: "Hackathon '26", info: 'Friday, 27th March · 2:30PM - 6:00PM · Orion · 3-4 Members', desc: `` },
  ],
}

export default function Activities() {
  const [tab, setTab] = useState('Events')

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-bold">Activities</h1>
      <p className="mt-2 text-slate-400">Explore the technical frontier of Currents '26</p>
      <div className="my-6 flex flex-wrap gap-3">
        {Object.keys(data).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`rounded-full border border-sky-500 px-5 py-2 ${tab === t ? 'bg-sky-500 text-slate-950' : ''}`}>{t}</button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data[tab].map(e => (
          <article key={e.title} className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-xl font-bold text-sky-400">{e.title}</h2>
            <p className="my-2 text-sm text-slate-400">{e.info}</p>
            <p>{e.desc}</p>
          </article>
        ))}
      </div>
    </div>
  )
}