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

export default function Team() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-bold">EEE Association Core</h1>
      <p className="mt-2 text-slate-400">People building Currents '26</p>
      {Object.entries(team).map(([role, names]) => (
        <section key={role} className="mt-8">
          <h2 className="mb-3 text-xl font-bold text-sky-400">{role}</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {names.map(n => (
              <div key={n} className="rounded-xl border border-slate-800 bg-slate-900 p-4 text-center">
                <img src={`/team/${n}.jpg`} alt={n} loading="lazy"
                onError={e => {
                  const types = ['jpeg', 'png', 'webp']
                  const i = Number(e.target.dataset.i || 0)
                  if (i < types.length) {
                    e.target.dataset.i = i + 1
                    e.target.src = `/team/${n}.${types[i]}`
                  } else e.target.style.display = 'none'
                }}
                className="mx-auto mb-3 h-24 w-24 rounded-full object-cover" />
                {n}
              </div>       
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}