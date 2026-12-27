const days = {
  'Day 0': [['4:30 PM - 6:00 PM', 'Inauguration', 'Opening ceremony of the event']],
  'Day 1': [
    ['10:00 AM - 1:00 PM', 'Hardware Workshop (Student Run)', 'Hands-on hardware-focused student-led workshop'],
    ['10:00 AM - 12:00 PM', 'Chief Guest Talk', 'Talk by the chief guest'],
    ['2:30 PM - 6:00 PM', 'Hackathon', 'Competitive hackathon session'],
  ],
  'Day 2': [
    ['9:00 AM - 5:00 PM', 'Maven Silicon Workshop', 'Understanding VLSI and its real-world application (VLSI Design Flow) - Theory & Hands-on (Third i)'],
    ['9:30 AM - 1:30 PM', 'Ditto Cybersecurity Workshop', 'Cybersecurity workshop session'],
    ['9:30 AM - 12:30 PM', 'MathWorks Workshop', 'Technical workshop by MathWorks (Third i)'],
    ['2:00 PM - 5:00 PM', 'BIS Guest Lecture', 'Guest lecture session'],
    ['3:00 PM - 6:00 PM', 'ML Workshop', 'Neural Style Transfer workshop'],
    ['6:30 PM', 'Lightning Feud', 'Interactive competitive event'],
    ['7:00 PM', 'Ohm Raider 2.1', 'Electrical-themed competitive event'],
  ],
  'Day 3': [
    ['9:30 AM - 1:30 PM', 'Ditto Agentic AI Workshop', 'Agentic AI workshop (Orion)'],
    ['1:00 PM', 'Alumni Talk', 'Talk by alumni'],
    ['1:30 PM', 'Colloquium Event', 'Discussion-based academic event'],
    ['2:00 PM - 5:00 PM', 'Software Workshop', 'Technical software-focused workshop'],
    ['5:30 PM', 'Valediction', 'Closing ceremony and wrap-up'],
    ['6:30 PM', 'Dhruva Event', 'Flagship Dhruva event'],
  ],
}

export default function Schedule() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl font-bold">Currents '26 Schedule</h1>
      <p className="mt-2 text-slate-400">Join us for an exciting three-day event filled with technical sessions, workshops, and networking opportunities.</p>
      {Object.entries(days).map(([day, items]) => (
        <section key={day} className="mt-8">
          <h2 className="mb-4 text-2xl font-bold text-sky-400">{day}</h2>
          <ol className="space-y-4 border-l border-sky-800 pl-5">
            {items.map(([time, title, desc]) => (
              <li key={title} tabIndex={0} className="cursor-pointer rounded-lg border border-slate-800 bg-slate-900/30 backdrop-blur-sm p-4 transition duration-300 hover:scale-105 hover:border-sky-400 hover:shadow-[0_0_20px_#fbbf2466] focus:scale-105 focus:border-sky-400">
                <p className="text-sm text-sky-300">{time}</p>
                <h3 className="font-bold">{title}</h3>
                <p className="text-slate-400">{desc}</p>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}