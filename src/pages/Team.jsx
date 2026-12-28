const team = {
  'Head of the Department': ['Dr. Sishaj P Simon'],
  'Faculty Advisor': ['Dr. S. Moorthi'],
  'Chairperson': ['Harini S'],
  'Overall Coordinator': ['Aditya Janga'],
  'Treasurer': ['Jayashree C'],
  'General Secretary': ['Sandeep Srinivasan', 'Vikas Sagi'],
  'General Executive Member': ['Rithik Anand', 'Vishnupriya'],
  'Joint Secretary': ['Vidula A R', 'Priyadarsan S T'],
  'Joint Executive Member': ['Pramod Teja Madduri', 'Madhumitha', 'Sumiran Rathore', 'R Premesh Muthukumar'],
  'Post Graduate Secretary': ['Himanshu Makhwana', 'Mustafa husain'],
  'PhD Secretary': ['Venkatesh M'],
  'Guest Lectures': ['Rutuja Mukund Bidwai', 'Hariprasad Sivakumar'],
  'Events': ['Jay Satvara', 'Patel Dishant'],
  'Workshops': ['Srinithi N', 'Yash Chavan', 'Abhinay Sai'],
  'Marketing': ['Mukilvarshan S', 'Prassanth Iyappan'],
  'Publicity': ['S Aravindh Krishna', 'Akash'],
  'Content': ['Kartik Aashish', 'Yashvi Chauhan'],
  'Design': ['Diksha Gulati', 'Priyanka Kutiyare'],
  'Webops': ['Piyush Singh', 'Viswa R K', 'Harish'],
  'Quality Assurance': ['Yeswanth Naidu'],
  'Social Responsibility': ['Visalakshi M', 'Nivedita Dhar'],
  'Public Relations & Hospitality': ['Srikumaran SS', 'Mohammed Sajid'],
  'Ambience': ['Priya Darshni S', 'Akshaya Pandian'],
  'Organising Committee': ['Haresh Kumar G S', 'Mahalakshmi Karikalan', 'Aniruddhan V'],
}

function Member({ name, role }) {
  return (
    <div tabIndex={0} className="group flex w-36 flex-col items-center text-center sm:w-44">
      <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-slate-700 bg-slate-800 transition duration-300 group-hover:scale-110 group-hover:border-sky-400 group-hover:shadow-[0_0_25px_#dcc9a3] group-focus:scale-110 group-focus:border-sky-400 group-focus:shadow-[0_0_25px_#dcc9a3] sm:h-36 sm:w-36">        <span className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-sky-400">
          {name.replace('Dr. ', '')[0]}
        </span>
        <img src={`/team/${name}.jpg`} alt={name} loading="lazy"
          onError={e => {
            const types = ['jpeg', 'png', 'webp']
            const i = Number(e.target.dataset.i || 0)
            if (i < types.length) {
              e.target.dataset.i = i + 1
              e.target.src = `/team/${name}.${types[i]}`
            } else e.target.style.display = 'none'
          }}
          className="relative h-full w-full object-cover" />
      </div>
      <h3 className="mt-4 font-semibold">{name}</h3>
      <p className="text-xs uppercase tracking-wider text-emerald-400">{role}</p>
    </div>
  )
}

const Row = ({ role, names }) => names.map(n => <Member key={role + n} name={n} role={role} />)
const Title = ({ text }) => <h2 className="mb-8 mt-14 text-center text-2xl font-bold text-sky-400">{text}</h2>
const row = 'flex flex-wrap justify-center gap-x-6 gap-y-10'

export default function Team() {
  const all = Object.entries(team)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-center text-4xl font-extrabold">EEE Association Core</h1>
      <p className="mt-2 text-center text-slate-400">People building Currents '26</p>

      <Title text="Faculty" />
      <div className={row}>{all.slice(0, 2).map(([r, n]) => <Row key={r} role={r} names={n} />)}</div>

      <Title text="Office Bearers" />
      <div className={row}>{all.slice(2, 11).map(([r, n]) => <Row key={r} role={r} names={n} />)}</div>

      {all.slice(11).map(([r, n]) => (
        <section key={r}>
          <Title text={r} />
          <div className={row}><Row role={r} names={n} /></div>
        </section>
      ))}
    </div>
  )
}