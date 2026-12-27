const sections = {
  'Eligible Refund Scenarios': [
    'Full event cancellation: a complete refund will be issued to all ticket holders.',
    'Workshop cancellation: only the cancelled workshop ticket amount will be fully refunded.',
    'Medical emergencies: full or partial refunds may be granted upon valid documentation.',
  ],
  'Scenarios Not Eligible for Refund': [
    'Changes to performer lineup, event flow, or workshop timings.',
    'Personal constraints such as illness, travel delays, or changed plans.',
    'Missed sessions or late arrival after the scheduled start time.',
  ],
  'How to Request a Refund': [
    'Email currents2k26@gmail.com within 1-2 days of the cancellation notice.',
    'Share your full name, ticket number, and the reason for your request.',
    'Our team will evaluate the request and reply within 3-5 business days.',
  ],
  'Refund Processing Timeline': [
    'Approved refunds are processed within 3-5 business days.',
    'Refunds are sent back only through the original payment method.',
  ],
  'Entry Fee': ['All participants are required to pay an entry fee of ₹150.'],
  'Additional Information': [
    'For questions or clarifications, contact currents2k26@gmail.com.',
    'These guidelines may be revised without prior notice; please check this page periodically.',
  ],
  'Need Help?': [
    'For refund questions, entry clarifications, or policy-related concerns, write to us at currents2k26@gmail.com.',
    'We will respond within 3-5 business days.',
  ],
}

export default function Instructions() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl font-bold">Instructions & Guidelines</h1>
      <p className="mt-2 text-slate-400">Please review every section before joining any Currents '26 activity.</p>
      {Object.entries(sections).map(([title, items]) => (
        <section key={title} className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="mb-3 text-xl font-bold text-sky-400">{title}</h2>
          <ul className="list-disc space-y-2 pl-5 break-words">
            {items.map(i => <li key={i}>{i}</li>)}
          </ul>
        </section>
      ))}
    </div>
  )
}