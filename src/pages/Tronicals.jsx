const issues = ['Volume 11 Issue 1', 'Volume 10 Issue 2', 'Volume 10 Issue 1']
const url = 'https://currents.nitt.edu/tronicals'

export default function Tronicals() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl font-bold">Tronicals Magazine</h1>
      <div className="my-6 rounded-xl border border-sky-500 p-6">
        <img src="/tronicals/11-2.png" alt="Volume 11 Issue 2 cover" className="mb-4 w-48 rounded-lg" />
        <h2 className="text-2xl font-bold">Volume 11 · Issue 2</h2>
        <p className="my-2">Explore the newest Tronicals release from EEEA.</p>
        <a href={url} className="text-sky-400">Read the Latest Issue</a>
      </div>
      <h2 className="mb-3 text-xl font-bold">Previous Issues</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {issues.map((i, n) => (
          <a key={i} href={url} className="rounded-xl bg-slate-900 p-4">
            <img src={`/tronicals/${['11-1', '10-2', '10-1'][n]}.png`} alt={`${i} cover`} loading="lazy" className="mb-2 w-full rounded-lg" />
            {i}
          </a>
        ))}
      </div>
      <p className="mt-6 text-slate-400">For older issues, please visit the Department of EEE newsletter archives.</p>
    </div>
  )
}