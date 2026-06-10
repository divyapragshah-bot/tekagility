// UsersPage.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Edit2, Trash2, Shield } from 'lucide-react'

const roles = ['super_admin', 'marketing_admin', 'content_admin', 'sales_admin']
const roleColors = { super_admin: 'badge-red', marketing_admin: 'badge-blue', content_admin: 'badge-green', sales_admin: 'badge-yellow' }

const initUsers = [
  { id: 1, name: 'Pragnesh Shah', email: 'admin@tekagility.com', role: 'super_admin', status: 'active', lastLogin: '2024-12-11 09:42' },
  { id: 2, name: 'Marketing Admin', email: 'marketing@tekagility.com', role: 'marketing_admin', status: 'active', lastLogin: '2024-12-10 14:20' },
  { id: 3, name: 'Content Admin', email: 'content@tekagility.com', role: 'content_admin', status: 'active', lastLogin: '2024-12-09 11:05' },
  { id: 4, name: 'Sales Admin', email: 'sales@tekagility.com', role: 'sales_admin', status: 'active', lastLogin: '2024-12-08 16:30' },
]

export default function UsersPage() {
  const [users, setUsers] = useState(initUsers)
  const [search, setSearch] = useState('')

  const filtered = users.filter(u => !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-bold text-white">Users & Roles</h1><p className="text-white/35 text-sm">{users.length} users</p></div>
        <button className="admin-btn admin-btn-primary text-xs"><Plus className="w-3.5 h-3.5" /> Add User</button>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/25" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." className="admin-input pl-9 text-xs" />
      </div>
      <div className="admin-card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr>{['Name', 'Email', 'Role', 'Status', 'Last Login', 'Actions'].map(h => (
              <th key={h} className="text-left px-4 py-3 text-[10px] text-white/25 font-mono uppercase tracking-wider border-b border-[#1A1A35]">{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id} className="table-row">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center text-[10px] font-bold text-[#00D4FF]">{u.name[0]}</div>
                    <span className="text-white text-xs font-medium">{u.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-white/45 text-xs">{u.email}</td>
                <td className="px-4 py-3"><span className={`admin-badge ${roleColors[u.role]} text-[9px]`}>{u.role.replace('_', ' ')}</span></td>
                <td className="px-4 py-3"><span className="admin-badge badge-green text-[9px]">{u.status}</span></td>
                <td className="px-4 py-3 text-white/30 text-xs font-mono">{u.lastLogin}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="p-1.5 rounded hover:bg-[#00D4FF]/10 text-white/30 hover:text-[#00D4FF] transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
                    <button className="p-1.5 rounded hover:bg-red-500/10 text-white/30 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Role permissions matrix */}
      <div className="admin-card">
        <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2"><Shield className="w-4 h-4 text-[#00D4FF]" />Role Permissions Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr>
                <th className="text-left pb-3 pr-6 text-[10px] text-white/25 font-mono uppercase">Permission</th>
                {roles.map(r => <th key={r} className="text-center pb-3 px-4 text-[10px] text-white/25 font-mono uppercase">{r.split('_')[0]}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'Dashboard', perms: [true, true, true, true] },
                { label: 'Manage Leads', perms: [true, false, false, true] },
                { label: 'Manage Blogs', perms: [true, false, true, false] },
                { label: 'Manage Users', perms: [true, false, false, false] },
                { label: 'View Analytics', perms: [true, true, true, true] },
                { label: 'SEO Manager', perms: [true, true, false, false] },
                { label: 'Newsletter', perms: [true, true, false, false] },
                { label: 'Audit Logs', perms: [true, false, false, false] },
                { label: 'Settings', perms: [true, false, false, false] },
              ].map(row => (
                <tr key={row.label} className="table-row">
                  <td className="py-2.5 pr-6 text-white/50">{row.label}</td>
                  {row.perms.map((p, i) => (
                    <td key={i} className="py-2.5 px-4 text-center">
                      <span className={p ? 'text-[#00FF88]' : 'text-white/15'}>{p ? '✓' : '—'}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
