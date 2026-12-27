import { useState } from 'react'
import { motion } from 'framer-motion'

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

function Card({ item, type, i }) {
  const [more, setMore] = useState(false)
  const parts = item.info.split(' · ')
  const [date, ...tags] = parts.filter(p => p !== 'Closed')
  const closed = parts.includes('Closed')

  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/60 backdrop-blur-sm">
        <div className="h-1 bg-gradient-to-r from-sky-500 via-sky-300 to-emerald-500" />
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between text-xs uppercase tracking-widest">
            <span className="text-emerald-400">{type}</span>
            {closed && <span className="rounded-full border border-red-400/50 px-3 py-1 text-red-300">Closed</span>}
          </div>
          <h2 className="mt-3 text-xl font-bold">{item.title}</h2>
          <p className="mt-2 text-sm text-sky-300">📅 {date}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {tags.map(t => <span key={t} className="rounded-full bg-slate-800 px-3 py-1 text-xs">{t}</span>)}
          </div>
          <p className={`mt-4 text-slate-300 ${more ? '' : 'line-clamp-3'}`}>{item.desc}</p>
          {item.desc.length > 120 && (
            <button onClick={() => setMore(!more)} className="mt-auto self-start pt-3 text-sm font-semibold text-sky-400">
              {more ? 'Show less ↑' : 'Read more →'}
            </button>
          )}
        </div>
      </article>
    </motion.div>
  )
}

export default function Activities() {
  const [tab, setTab] = useState('Events')
  const list = data[tab]

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="text-center">
        <h1 className="bg-gradient-to-r from-sky-300 to-emerald-400 bg-clip-text text-5xl font-extrabold text-transparent">Activities</h1>
        <p className="mt-3 text-slate-400">Explore the technical frontier of Currents '26</p>
      </div>
      <div className="my-8 flex flex-wrap justify-center gap-3">
        {Object.keys(data).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`rounded-full border border-slate-700 px-5 py-2 font-semibold ${tab === t ? 'bg-sky-500 text-slate-950' : 'bg-slate-900/60'}`}>
            {t} <span className="ml-1 text-xs opacity-70">{data[t].length}</span>
          </button>
        ))}
      </div>
      <div className={`grid gap-6 ${list.length > 1 ? 'md:grid-cols-2 lg:grid-cols-3' : 'mx-auto max-w-xl'}`}>
        {list.map((e, i) => <Card key={e.title} item={e} type={tab.replace(/s$/, '')} i={i} />)}
      </div>
    </div>
  )
}