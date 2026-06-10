import { useState } from 'react'
import { Shield, Search, Filter } from 'lucide-react'

const logs = [
  { id: 1, user: 'admin@tekagility.com', action: 'LOGIN', resource: 'Admin Panel', details: 'Successful login from 103.21.x.x', level: 'info', time: '2024-12-11 09:42:18' },
  { id: 2, user: 'admin@tekagility.com', action: 'UPDATE', resource: 'Blog Post', details: 'Published "What is AI-Powered SOC?"', level: 'info', time: '2024-12-11 09:55:34' },
  { id: 3, user: 'marketing@tekagility.com', action: 'CREATE', resource: 'Newsletter Campaign', details: 'Created campaign "AI Security Trends 2025"', level: 'info', time: '2024-12-10 14:22:05' },
  { id: 4, user: 'sales@tekagility.com', action: 'UPDATE', resource: 'Lead #142', details: 'Changed stage from Discovery to Proposal', level: 'info', time: '2024-12-10 11:15:42' },
  { id: 5, user: 'content@tekagility.com', action: 'DELETE', resource: 'Media File', details: 'Deleted old-banner.jpg', level: 'warning', time: '2024-12-09 16:33:21' },
  { id: 6, user: 'admin@tekagility.com', action: 'SETTINGS', resource: 'System', details: 'Updated SMTP configuration', level: 'warning', time: '2024-12-09 10:08:55' },
  { id: 7, user: 'unknown', action: 'LOGIN_FAILED', resource: 'Admin Panel', details: 'Failed login attempt from 45.33.x.x', level: 'error', time: '2024-12-08 03:21:07' },
  { id: 8, user: 'admin@tekagility.com', action: 'CREATE', resource: 'User', details: 'Created new user content@tekagility.com', level: 'info', time: '2024-12-07 15:44:29' },
]

const levelColors = { info: 'badge-blue', warning: 'badge-yellow', error: 'badge-red' }
const actionColors = { LOGIN: '#00FF88', UPDATE: '#00D4FF', CREATE: '#7B2FBE', DELETE: '#FF4444', SETTINGS: '#FFD700', LOGIN_FAILED: '#FF4444' }

export default function AuditLogsPage() {
  const [search, setSearch] = useState('')
  const [levelFilter, setLevelFilter] = useState('all')

  const filtered = logs.filter(l => {
    const matchLevel = levelFilter === 'all' || l.level === levelFilter
    const q = search.toLowerCase()
    const matchSearch = !q || l.user.includes(q) || l.action.toLowerCase().includes(q) || l.resource.toLowerCase().includes(q)
    return matchLevel && matchSearch
  })

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2"><Shield className="w-5 h-5 text-[#00D4FF]" />Audit Logs</h1>
          <p className="text-white/35 text-sm">Complete activity trail for compliance and security</p>
        </div>
        <button className="admin-btn text-white/40 border border-[#1A1A35] text-xs">Export CSV</button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/25" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search logs..." className="admin-input pl-9 text-xs" />
        </div>
        <select value={levelFilter} onChange={e => setLevelFilter(e.target.value)} className="admin-input text-xs w-auto">
          <option value="all" style={{ background: '#0F0F24' }}>All Levels</option>
          <option value="info" style={{ background: '#0F0F24' }}>Info</option>
          <option value="warning" style={{ background: '#0F0F24' }}>Warning</option>
          <option value="error" style={{ background: '#0F0F24' }}>Error</option>
        </select>
      </div>

      <div className="admin-card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr>{['Time', 'User', 'Action', 'Resource', 'Details', 'Level'].map(h => (
              <th key={h} className="text-left px-4 py-3 text-[10px] text-white/25 font-mono uppercase border-b border-[#1A1A35]">{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {filtered.map(log => (
              <tr key={log.id} className="table-row">
                <td className="px-4 py-3 text-white/30 text-[10px] font-mono whitespace-nowrap">{log.time}</td>
                <td className="px-4 py-3 text-white/55 text-xs">{log.user}</td>
                <td className="px-4 py-3">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded" style={{ color: actionColors[log.action] || '#00D4FF', background: `${actionColors[log.action] || '#00D4FF'}12` }}>
                    {log.action}
                  </span>
                </td>
                <td className="px-4 py-3 text-white/60 text-xs">{log.resource}</td>
                <td className="px-4 py-3 text-white/40 text-xs max-w-xs truncate">{log.details}</td>
                <td className="px-4 py-3"><span className={`admin-badge ${levelColors[log.level]} text-[9px]`}>{log.level}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
