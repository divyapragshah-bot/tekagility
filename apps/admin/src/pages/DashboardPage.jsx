import { motion } from 'framer-motion'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Users, Mail, BarChart3, ArrowUpRight, ArrowDownRight, Globe, Shield, Brain, Cloud, Eye, FileText } from 'lucide-react'

const visitorData = [
  { month: 'Jul', visitors: 2100, leads: 42 }, { month: 'Aug', visitors: 2800, leads: 58 },
  { month: 'Sep', visitors: 3200, leads: 71 }, { month: 'Oct', visitors: 2900, leads: 63 },
  { month: 'Nov', visitors: 4100, leads: 94 }, { month: 'Dec', visitors: 5200, leads: 128 },
]

const serviceLeads = [
  { name: 'Cybersecurity', value: 38, color: '#00FF88' },
  { name: 'AI Solutions', value: 28, color: '#00D4FF' },
  { name: 'Cloud', value: 18, color: '#7B2FBE' },
  { name: 'Digital Tx', value: 10, color: '#FF6B35' },
  { name: 'DPDP', value: 6, color: '#FFD700' },
]

const recentLeads = [
  { name: 'Rajesh Mehta', company: 'Apex Co-operative Bank', service: 'Cybersecurity', status: 'hot', time: '2h ago', value: '₹8L' },
  { name: 'Priya Sharma', company: 'National Finance Corp', service: 'AI Solutions', status: 'warm', time: '4h ago', value: '₹15L' },
  { name: 'Amit Patel', company: 'HealthFirst Hospital', service: 'Cloud', status: 'warm', time: '1d ago', value: '₹6L' },
  { name: 'Sunita Rao', company: 'State Manufacturing', service: 'Digital Transformation', status: 'cold', time: '2d ago', value: '₹22L' },
  { name: 'Vivek Singh', company: 'TechCorp India', service: 'DPDP Compliance', status: 'hot', time: '3d ago', value: '₹3L' },
]

const statusBadge = (status) => {
  const map = { hot: 'badge-red', warm: 'badge-yellow', cold: 'badge-blue' }
  return <span className={`admin-badge ${map[status]}`}>{status}</span>
}

const stats = [
  { label: 'Total Visitors', value: '18,420', change: '+23%', up: true, icon: Eye, color: '#00D4FF' },
  { label: 'New Leads', value: '456', change: '+18%', up: true, icon: Users, color: '#00FF88' },
  { label: 'Conversion Rate', value: '2.48%', change: '+0.3%', up: true, icon: TrendingUp, color: '#7B2FBE' },
  { label: 'Assessments', value: '184', change: '+41%', up: true, icon: FileText, color: '#FFD700' },
  { label: 'Newsletter Subs', value: '2,341', change: '+12%', up: true, icon: Mail, color: '#FF6B35' },
  { label: 'Avg Session', value: '4m 12s', change: '-8s', up: false, icon: BarChart3, color: '#E040FB' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[#0F0F24] border border-[#1A1A35] rounded-lg p-3 text-xs">
      <div className="text-white/50 mb-2">{label}</div>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-white/70 capitalize">{p.name}:</span>
          <span className="text-white font-bold">{p.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Dashboard</h1>
          <p className="text-white/35 text-sm mt-0.5">Welcome back. Here's what's happening.</p>
        </div>
        <div className="text-xs text-white/25 font-mono">Last updated: just now</div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${s.color}15`, border: `1px solid ${s.color}25` }}>
                <s.icon className="w-3.5 h-3.5" style={{ color: s.color }} />
              </div>
              <span className={`flex items-center gap-0.5 text-[10px] font-mono ${s.up ? 'text-[#00FF88]' : 'text-red-400'}`}>
                {s.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}{s.change}
              </span>
            </div>
            <div className="text-xl font-bold text-white mb-0.5">{s.value}</div>
            <div className="text-white/35 text-[11px]">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Visitors + Leads chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="admin-card lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-semibold text-sm">Traffic & Leads</h3>
              <p className="text-white/30 text-xs">Last 6 months</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={visitorData}>
              <defs>
                <linearGradient id="gVisitors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gLeads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7B2FBE" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#7B2FBE" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A35" />
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="visitors" stroke="#00D4FF" strokeWidth={2} fill="url(#gVisitors)" />
              <Area type="monotone" dataKey="leads" stroke="#7B2FBE" strokeWidth={2} fill="url(#gLeads)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Lead Sources Pie */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="admin-card">
          <h3 className="text-white font-semibold text-sm mb-1">Leads by Service</h3>
          <p className="text-white/30 text-xs mb-4">This month</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={serviceLeads} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {serviceLeads.map((entry, i) => <Cell key={i} fill={entry.color} opacity={0.85} />)}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, '']} contentStyle={{ background: '#0F0F24', border: '1px solid #1A1A35', borderRadius: 8, fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {serviceLeads.map(s => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
                  <span className="text-white/50">{s.name}</span>
                </div>
                <span className="text-white font-mono">{s.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent leads table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="admin-card">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-white font-semibold text-sm">Recent Leads</h3>
            <p className="text-white/30 text-xs">Latest incoming leads</p>
          </div>
          <a href="/leads" className="text-xs text-[#00D4FF] hover:underline">View All →</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left">
                {['Name', 'Company', 'Service', 'Status', 'Value', 'Time'].map(h => (
                  <th key={h} className="pb-3 pr-4 text-xs text-white/25 font-mono uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentLeads.map((lead, i) => (
                <tr key={i} className="table-row">
                  <td className="py-3 pr-4 text-white font-medium">{lead.name}</td>
                  <td className="py-3 pr-4 text-white/50 text-xs">{lead.company}</td>
                  <td className="py-3 pr-4 text-white/60 text-xs">{lead.service}</td>
                  <td className="py-3 pr-4">{statusBadge(lead.status)}</td>
                  <td className="py-3 pr-4 text-white/70 text-xs font-mono">{lead.value}</td>
                  <td className="py-3 text-white/30 text-xs">{lead.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
