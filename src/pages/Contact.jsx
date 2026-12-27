const input = 'mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 p-3'

export default function Contact() {
  const send = (e) => {
    e.preventDefault()
    const { name, email, college, query } = Object.fromEntries(new FormData(e.target))
    const body = `Name: ${name}\nEmail: ${email}\nCollege: ${college}\n\n${query}`
    window.location.href = `mailto:currents2k26@gmail.com?subject=Query from ${encodeURIComponent(name)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-center text-4xl font-bold">Contact Us</h1>
      <p className="mt-2 text-center text-slate-400">Have a question about events, inductions, or registrations? Send us a message.</p>
      <form onSubmit={send} className="mt-8 space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6">
        {['Name', 'Email', 'College'].map(f => (
          <label key={f} className="block">{f} *
            <input name={f.toLowerCase()} type={f === 'Email' ? 'email' : 'text'} required placeholder={`Enter your ${f.toLowerCase()}`} className={input} />
          </label>
        ))}
        <label className="block">Query *
          <textarea name="query" rows="5" required placeholder="Write your message" className={input} />
        </label>
        <button className="w-full rounded-lg bg-sky-500 py-3 font-semibold text-slate-950">Submit Message</button>
      </form>
    </div>
  )
}