import { useState } from 'react'
import { Mail, Users, Send, Plus, Trash2, Eye } from 'lucide-react'

const subscribers = [
  { email: 'rajesh@apexbank.com', name: 'Rajesh Mehta', date: '2024-12-10', status: 'active', tags: ['BFSI', 'Cybersecurity'] },
  { email: 'priya@nfc.com', name: 'Priya Sharma', date: '2024-12-08', status: 'active', tags: ['AI', 'BFSI'] },
  { email: 'amit@healthfirst.com', name: 'Amit Patel', date: '2024-12-05', status: 'active', tags: ['Healthcare', 'Cloud'] },
  { email: 'sunita@statemfg.com', name: 'Sunita Rao', date: '2024-12-01', status: 'unsubscribed', tags: ['Manufacturing'] },
  { email: 'vivek@techcorp.in', name: 'Vivek Singh', date: '2024-11-28', status: 'active', tags: ['DPDP'] },
]

const campaigns = [
  { subject: 'AI Security Trends 2025 — TekAgility Insights', sent: '2024-12-01', recipients: 2100, openRate: '38%', clickRate: '12%', status: 'sent' },
  { subject: 'DPDP Act Compliance Deadline Alert', sent: '2024-11-20', recipients: 1850, openRate: '45%', clickRate: '18%', status: 'sent' },
  { subject: 'New: AI-Powered SOC for BFSI', sent: '2024-11-05', recipients: 1620, openRate: '32%', clickRate: '9%', status: 'sent' },
  { subject: 'January 2025 Webinar: Cloud Migration for Banks', sent: null, recipients: 0, openRate: '-', clickRate: '-', status: 'draft' },
]

export default function NewsletterPage() {
  const [tab, setTab] = useState('campaigns')

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-bold text-white">Newsletter</h1><p className="text-white/35 text-sm">Manage campaigns and subscribers</p></div>
        <button className="admin-btn admin-btn-primary text-xs"><Plus className="w-3.5 h-3.5" /> New Campaign</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Subscribers', value: '2,341', icon: Users, color: '#00D4FF' },
          { label: 'Active Subs', value: '2,180', icon: Mail, color: '#00FF88' },
          { label: 'Avg Open Rate', value: '38.3%', icon: Eye, color: '#7B2FBE' },
          { label: 'Campaigns Sent', value: '12', icon: Send, color: '#FFD700' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center mb-3" style={{ background: `${s.color}15`, border: `1px solid ${s.color}25` }}>
              <s.icon className="w-3.5 h-3.5" style={{ color: s.color }} />
            </div>
            <div className="text-xl font-bold text-white mb-0.5">{s.value}</div>
            <div className="text-white/35 text-[11px]">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-[#080812] border border-[#1A1A35] rounded-lg p-1 w-fit">
        {['campaigns', 'subscribers'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded text-xs font-medium capitalize transition-all ${tab === t ? 'bg-[#0F0F24] text-white border border-[#1A1A35]' : 'text-white/35 hover:text-white/60'}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'campaigns' && (
        <div className="admin-card p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr>{['Subject', 'Status', 'Recipients', 'Open Rate', 'Click Rate', 'Sent', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-[10px] text-white/25 font-mono uppercase border-b border-[#1A1A35]">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {campaigns.map((c, i) => (
                <tr key={i} className="table-row">
                  <td className="px-4 py-3 text-white text-xs font-medium max-w-xs truncate">{c.subject}</td>
                  <td className="px-4 py-3"><span className={`admin-badge text-[9px] ${c.status === 'sent' ? 'badge-green' : 'badge-blue'}`}>{c.status}</span></td>
                  <td className="px-4 py-3 text-white/50 text-xs">{c.recipients.toLocaleString()}</td>
                  <td className="px-4 py-3 text-white/70 text-xs">{c.openRate}</td>
                  <td className="px-4 py-3 text-white/70 text-xs">{c.clickRate}</td>
                  <td className="px-4 py-3 text-white/30 text-xs">{c.sent || '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="p-1.5 rounded hover:bg-[#00D4FF]/10 text-white/30 hover:text-[#00D4FF] transition-colors"><Eye className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded hover:bg-red-500/10 text-white/30 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'subscribers' && (
        <div className="admin-card p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr>{['Name', 'Email', 'Tags', 'Status', 'Date', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-[10px] text-white/25 font-mono uppercase border-b border-[#1A1A35]">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {subscribers.map((s, i) => (
                <tr key={i} className="table-row">
                  <td className="px-4 py-3 text-white text-xs font-medium">{s.name}</td>
                  <td className="px-4 py-3 text-white/45 text-xs font-mono">{s.email}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      {s.tags.map(t => <span key={t} className="px-1.5 py-0.5 rounded text-[9px] bg-[#00D4FF]/8 text-[#00D4FF] border border-[#00D4FF]/15">{t}</span>)}
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className={`admin-badge text-[9px] ${s.status === 'active' ? 'badge-green' : 'badge-red'}`}>{s.status}</span></td>
                  <td className="px-4 py-3 text-white/30 text-xs">{s.date}</td>
                  <td className="px-4 py-3"><button className="p-1.5 rounded hover:bg-red-500/10 text-white/30 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
