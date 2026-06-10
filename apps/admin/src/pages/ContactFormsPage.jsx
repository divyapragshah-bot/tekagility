import { useState } from 'react'
import { Mail, Eye, Trash2, Search, Reply } from 'lucide-react'

const forms = [
  { id: 1, name: 'Rajesh Mehta', email: 'rajesh@apexbank.com', company: 'Apex Co-operative Bank', service: 'Cybersecurity', message: 'We are looking for a comprehensive cybersecurity audit and AI-SOC implementation for our 45-branch bank. Please share your approach and pricing.', date: '2024-12-11 09:12', status: 'new' },
  { id: 2, name: 'Priya Sharma', email: 'priya@nfc.com', company: 'National Finance Corp', service: 'AI Solutions', message: 'Interested in your AI Revenue Engine for cross-selling to our 2 lakh customers. Need a demo ASAP.', date: '2024-12-10 15:45', status: 'replied' },
  { id: 3, name: 'Amit Patel', email: 'amit@healthfirst.com', company: 'HealthFirst Hospital', service: 'Cloud', message: 'We want to migrate our HIS to AWS. HIPAA compliance is mandatory. Can you share a migration timeline?', date: '2024-12-09 11:22', status: 'new' },
  { id: 4, name: 'Sunita Rao', email: 'sunita@statemfg.com', company: 'State Manufacturing', service: 'Digital Transformation', message: 'Full ERP replacement needed. Currently on SAP R/3. Want to evaluate cloud ERP options with AI augmentation.', date: '2024-12-08 14:30', status: 'read' },
  { id: 5, name: 'Vivek Singh', email: 'vivek@techcorp.in', company: 'TechCorp India', service: 'DPDP Compliance', message: 'Urgent — we need DPDP Act compliance by February 2025. Can we start assessment this week?', date: '2024-12-07 10:05', status: 'replied' },
]

const statusMap = { new: 'badge-red', read: 'badge-blue', replied: 'badge-green' }

export default function ContactFormsPage() {
  const [entries, setEntries] = useState(forms)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const filtered = entries.filter(e =>
    !search || e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.email.toLowerCase().includes(search.toLowerCase()) ||
    e.company.toLowerCase().includes(search.toLowerCase())
  )

  const markRead = (id) => {
    setEntries(es => es.map(e => e.id === id && e.status === 'new' ? { ...e, status: 'read' } : e))
    setSelected(s => s?.id === id ? { ...s, status: s.status === 'new' ? 'read' : s.status } : s)
  }

  const deleteEntry = (id) => {
    setEntries(es => es.filter(e => e.id !== id))
    if (selected?.id === id) setSelected(null)
  }

  return (
    <div className="flex gap-5 h-full">
      {/* List */}
      <div className={`flex flex-col ${selected ? 'hidden lg:flex lg:w-2/5' : 'w-full'}`}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold text-white">Contact Forms</h1>
            <p className="text-white/35 text-sm">{entries.filter(e => e.status === 'new').length} new messages</p>
          </div>
        </div>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/25" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="admin-input pl-9 text-xs" />
        </div>
        <div className="space-y-2 flex-1 overflow-y-auto">
          {filtered.map(entry => (
            <div key={entry.id} onClick={() => { setSelected(entry); markRead(entry.id) }}
              className={`admin-card cursor-pointer transition-all ${selected?.id === entry.id ? 'border-[#00D4FF]/30 bg-[#00D4FF]/5' : 'hover:border-white/15'} ${entry.status === 'new' ? 'border-l-2 border-l-[#00D4FF]' : ''}`}>
              <div className="flex items-start justify-between mb-1">
                <div>
                  <span className="text-white text-sm font-semibold">{entry.name}</span>
                  {entry.status === 'new' && <span className="ml-2 w-1.5 h-1.5 rounded-full bg-[#00D4FF] inline-block" />}
                </div>
                <span className={`admin-badge ${statusMap[entry.status]} text-[9px]`}>{entry.status}</span>
              </div>
              <div className="text-white/40 text-xs mb-1">{entry.company} · {entry.service}</div>
              <p className="text-white/35 text-xs line-clamp-2">{entry.message}</p>
              <div className="text-white/20 text-[10px] mt-2 font-mono">{entry.date}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail */}
      {selected && (
        <div className="w-full lg:w-3/5 flex flex-col gap-4">
          <div className="admin-card">
            <div className="flex items-start justify-between mb-5">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-white font-bold text-lg">{selected.name}</h2>
                  <span className={`admin-badge ${statusMap[selected.status]} text-[9px]`}>{selected.status}</span>
                </div>
                <div className="text-white/40 text-sm">{selected.company}</div>
              </div>
              <button onClick={() => setSelected(null)} className="text-white/25 hover:text-white/60 text-xl">✕</button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { label: 'Email', value: selected.email },
                { label: 'Service Interest', value: selected.service },
                { label: 'Company', value: selected.company },
                { label: 'Received', value: selected.date },
              ].map(d => (
                <div key={d.label} className="bg-[#080812] rounded-lg p-3">
                  <div className="text-[9px] text-white/25 font-mono uppercase mb-1">{d.label}</div>
                  <div className="text-white text-xs font-medium">{d.value}</div>
                </div>
              ))}
            </div>

            <div className="bg-[#080812] rounded-lg p-4 mb-5">
              <div className="text-[9px] text-white/25 font-mono uppercase mb-2">Message</div>
              <p className="text-white/65 text-sm leading-relaxed">{selected.message}</p>
            </div>

            <div className="flex gap-3">
              <a href={`mailto:${selected.email}?subject=Re: Your inquiry about ${selected.service}`}
                className="admin-btn admin-btn-primary text-xs flex items-center gap-2">
                <Reply className="w-3.5 h-3.5" /> Reply via Email
              </a>
              <button onClick={() => deleteEntry(selected.id)} className="admin-btn admin-btn-danger text-xs flex items-center gap-2">
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </div>

          {/* Convert to lead */}
          <div className="admin-card border-[#00D4FF]/15">
            <h3 className="text-white font-semibold text-sm mb-3">Convert to Lead</h3>
            <p className="text-white/40 text-xs mb-4">Add this contact to your CRM lead pipeline for follow-up tracking.</p>
            <button className="admin-btn admin-btn-primary text-xs">Add to CRM Pipeline</button>
          </div>
        </div>
      )}
    </div>
  )
}
