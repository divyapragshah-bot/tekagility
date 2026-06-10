import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Plus, Phone, Mail, MoreVertical, ArrowUpRight, Edit2, Trash2, MessageSquare, User } from 'lucide-react'

const initialLeads = [
  { id: 1, name: 'Rajesh Mehta', email: 'rajesh@apexbank.com', phone: '+91 98765 43210', company: 'Apex Co-operative Bank', service: 'Cybersecurity', status: 'hot', stage: 'Proposal', value: '₹8,00,000', assignedTo: 'Pragnesh Shah', date: '2024-12-10', notes: 'Interested in AI SOC + VAPT. Budget approved. Decision next week.' },
  { id: 2, name: 'Priya Sharma', email: 'priya@nfc.com', phone: '+91 87654 32109', company: 'National Finance Corp', service: 'AI Solutions', status: 'warm', stage: 'Discovery', value: '₹15,00,000', assignedTo: 'Satish Kumar', date: '2024-12-09', notes: 'Wants AI revenue engine for cross-selling. Multiple stakeholders.' },
  { id: 3, name: 'Amit Patel', email: 'amit@healthfirst.com', phone: '+91 76543 21098', company: 'HealthFirst Hospital', service: 'Cloud', status: 'warm', stage: 'Demo Done', value: '₹6,00,000', assignedTo: 'Pragnesh Shah', date: '2024-12-08', notes: 'Cloud migration of on-prem HIS. HIPAA compliance required.' },
  { id: 4, name: 'Sunita Rao', email: 'sunita@statemfg.com', phone: '+91 65432 10987', company: 'State Manufacturing Ltd', service: 'Digital Transformation', status: 'cold', stage: 'Qualified', value: '₹22,00,000', assignedTo: 'Satish Kumar', date: '2024-12-06', notes: 'ERP replacement project. Long sales cycle expected. CFO approval needed.' },
  { id: 5, name: 'Vivek Singh', email: 'vivek@techcorp.in', phone: '+91 54321 09876', company: 'TechCorp India', service: 'DPDP Compliance', status: 'hot', stage: 'Closing', value: '₹3,00,000', assignedTo: 'Pragnesh Shah', date: '2024-12-05', notes: 'DPDP readiness assessment + implementation. Urgent — deadline Feb 2025.' },
  { id: 6, name: 'Meera Iyer', email: 'meera@ruralbank.com', phone: '+91 43210 98765', company: 'Rural Co-op Bank', service: 'Cybersecurity', status: 'warm', stage: 'Discovery', value: '₹4,50,000', assignedTo: 'Satish Kumar', date: '2024-12-04', notes: 'Small bank, first-time VAPT. Budget sensitive.' },
]

const stages = ['All', 'Qualified', 'Discovery', 'Demo Done', 'Proposal', 'Closing', 'Won', 'Lost']
const statusColors = { hot: 'badge-red', warm: 'badge-yellow', cold: 'badge-blue' }
const stageColors = { Qualified: '#00D4FF', Discovery: '#7B2FBE', 'Demo Done': '#FF6B35', Proposal: '#FFD700', Closing: '#00FF88', Won: '#00FF88', Lost: '#FF4444' }

export default function LeadsPage() {
  const [leads, setLeads] = useState(initialLeads)
  const [search, setSearch] = useState('')
  const [stageFilter, setStageFilter] = useState('All')
  const [selectedLead, setSelectedLead] = useState(null)
  const [newNote, setNewNote] = useState('')

  const filtered = leads.filter(l => {
    const matchStage = stageFilter === 'All' || l.stage === stageFilter
    const q = search.toLowerCase()
    const matchSearch = !q || l.name.toLowerCase().includes(q) || l.company.toLowerCase().includes(q) || l.service.toLowerCase().includes(q)
    return matchStage && matchSearch
  })

  const updateStatus = (id, status) => {
    setLeads(ls => ls.map(l => l.id === id ? { ...l, status } : l))
    if (selectedLead?.id === id) setSelectedLead(sl => ({ ...sl, status }))
  }

  const updateStage = (id, stage) => {
    setLeads(ls => ls.map(l => l.id === id ? { ...l, stage } : l))
    if (selectedLead?.id === id) setSelectedLead(sl => ({ ...sl, stage }))
  }

  const addNote = () => {
    if (!newNote.trim() || !selectedLead) return
    const updatedNotes = `${selectedLead.notes}\n[${new Date().toLocaleDateString()}] ${newNote}`
    setLeads(ls => ls.map(l => l.id === selectedLead.id ? { ...l, notes: updatedNotes } : l))
    setSelectedLead(sl => ({ ...sl, notes: updatedNotes }))
    setNewNote('')
  }

  return (
    <div className="flex gap-5 h-full">
      {/* Lead list */}
      <div className={`flex flex-col ${selectedLead ? 'hidden lg:flex lg:w-1/2 xl:w-3/5' : 'w-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold text-white">Lead Management</h1>
            <p className="text-white/35 text-sm">{filtered.length} leads</p>
          </div>
          <button className="admin-btn admin-btn-primary text-xs">
            <Plus className="w-3.5 h-3.5" /> Add Lead
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/25" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search leads..." className="admin-input pl-9 text-xs" />
          </div>
          <select value={stageFilter} onChange={e => setStageFilter(e.target.value)} className="admin-input text-xs w-full sm:w-auto">
            {stages.map(s => <option key={s} value={s} style={{ background: '#0F0F24' }}>{s}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="admin-card flex-1 overflow-hidden flex flex-col p-0">
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-[#0F0F24] z-10">
                <tr>
                  {['Lead', 'Service', 'Stage', 'Value', 'Assigned', 'Status'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-[10px] text-white/25 font-mono uppercase tracking-wider border-b border-[#1A1A35]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(lead => (
                  <tr key={lead.id} onClick={() => setSelectedLead(lead)}
                    className={`table-row cursor-pointer ${selectedLead?.id === lead.id ? 'bg-[#00D4FF]/5 border-l-2 border-l-[#00D4FF]' : ''}`}>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-white text-xs">{lead.name}</div>
                      <div className="text-white/35 text-[10px]">{lead.company}</div>
                    </td>
                    <td className="px-4 py-3 text-white/55 text-xs">{lead.service}</td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] px-2 py-0.5 rounded font-mono" style={{ background: `${stageColors[lead.stage]}15`, color: stageColors[lead.stage], border: `1px solid ${stageColors[lead.stage]}25` }}>
                        {lead.stage}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-white/70 text-xs font-mono">{lead.value}</td>
                    <td className="px-4 py-3 text-white/40 text-xs">{lead.assignedTo.split(' ')[0]}</td>
                    <td className="px-4 py-3">
                      <span className={`admin-badge ${statusColors[lead.status]} text-[10px]`}>{lead.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Lead detail panel */}
      {selectedLead && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-1/2 xl:w-2/5 flex flex-col gap-4">
          <div className="admin-card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center">
                  <User className="w-4 h-4 text-[#00D4FF]" />
                </div>
                <div>
                  <h2 className="text-white font-bold">{selectedLead.name}</h2>
                  <div className="text-white/40 text-xs">{selectedLead.company}</div>
                </div>
              </div>
              <button onClick={() => setSelectedLead(null)} className="text-white/25 hover:text-white/60 transition-colors text-lg">✕</button>
            </div>

            {/* Contact links */}
            <div className="flex gap-2 mb-5">
              <a href={`mailto:${selectedLead.email}`} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00D4FF]/8 border border-[#00D4FF]/18 text-[#00D4FF] text-xs hover:bg-[#00D4FF]/15 transition-colors">
                <Mail className="w-3 h-3" /> {selectedLead.email}
              </a>
              <a href={`tel:${selectedLead.phone}`} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00FF88]/8 border border-[#00FF88]/18 text-[#00FF88] text-xs hover:bg-[#00FF88]/15 transition-colors">
                <Phone className="w-3 h-3" /> {selectedLead.phone}
              </a>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { label: 'Service', value: selectedLead.service },
                { label: 'Value', value: selectedLead.value },
                { label: 'Assigned To', value: selectedLead.assignedTo },
                { label: 'Date', value: selectedLead.date },
              ].map(d => (
                <div key={d.label} className="bg-[#080812] rounded-lg p-3">
                  <div className="text-[9px] text-white/25 font-mono uppercase mb-1">{d.label}</div>
                  <div className="text-white text-xs font-medium">{d.value}</div>
                </div>
              ))}
            </div>

            {/* Stage selector */}
            <div className="mb-3">
              <div className="text-[9px] text-white/25 font-mono uppercase mb-2">Stage</div>
              <div className="flex flex-wrap gap-1.5">
                {['Qualified', 'Discovery', 'Demo Done', 'Proposal', 'Closing', 'Won', 'Lost'].map(s => (
                  <button key={s} onClick={() => updateStage(selectedLead.id, s)}
                    className="px-2.5 py-1 rounded text-[10px] font-mono transition-all"
                    style={selectedLead.stage === s
                      ? { background: `${stageColors[s]}20`, color: stageColors[s], border: `1px solid ${stageColors[s]}40` }
                      : { background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.35)', border: '1px solid #1A1A35' }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Status selector */}
            <div>
              <div className="text-[9px] text-white/25 font-mono uppercase mb-2">Status</div>
              <div className="flex gap-2">
                {['hot', 'warm', 'cold'].map(s => (
                  <button key={s} onClick={() => updateStatus(selectedLead.id, s)}
                    className={`admin-badge capitalize cursor-pointer hover:opacity-80 transition-opacity ${statusColors[s]} ${selectedLead.status === s ? 'ring-1 ring-offset-1 ring-offset-[#0F0F24]' : 'opacity-50'}`}
                    style={selectedLead.status === s ? { ringColor: 'currentColor' } : {}}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="admin-card flex-1 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-4 h-4 text-[#00D4FF]" />
              <h3 className="text-white font-semibold text-sm">Notes</h3>
            </div>
            <div className="flex-1 bg-[#080812] rounded-lg p-3 mb-3 text-xs text-white/55 leading-relaxed whitespace-pre-wrap min-h-[100px]">
              {selectedLead.notes || 'No notes yet.'}
            </div>
            <div className="flex gap-2">
              <input value={newNote} onChange={e => setNewNote(e.target.value)} placeholder="Add a note..."
                onKeyDown={e => e.key === 'Enter' && addNote()}
                className="admin-input flex-1 text-xs" />
              <button onClick={addNote} className="admin-btn admin-btn-primary !px-3">Add</button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
