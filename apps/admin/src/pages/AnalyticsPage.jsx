import { motion } from 'framer-motion'
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Users, Eye, Clock, Globe, Smartphone, Monitor } from 'lucide-react'

const traffic = [
  { date: 'Nov 1', organic: 420, direct: 180, referral: 95, social: 62 },
  { date: 'Nov 8', organic: 510, direct: 210, referral: 110, social: 78 },
  { date: 'Nov 15', organic: 580, direct: 240, referral: 130, social: 90 },
  { date: 'Nov 22', organic: 650, direct: 290, referral: 150, social: 105 },
  { date: 'Nov 29', organic: 720, direct: 320, referral: 180, social: 125 },
  { date: 'Dec 6', organic: 890, direct: 380, referral: 210, social: 148 },
]

const topPages = [
  { page: '/ (Home)', views: 5420, bounce: '38%', time: '3m 42s' },
  { page: '/services/cybersecurity', views: 2840, bounce: '29%', time: '5m 10s' },
  { page: '/services/ai-solutions', views: 2210, bounce: '32%', time: '4m 55s' },
  { page: '/industries/bfsi', views: 1890, bounce: '35%', time: '4m 22s' },
  { page: '/assessments/cybersecurity', views: 1640, bounce: '22%', time: '6m 15s' },
  { page: '/blog/what-is-ai-powered-soc', views: 1240, bounce: '41%', time: '7m 30s' },
  { page: '/contact', views: 980, bounce: '18%', time: '2m 45s' },
]

const sources = [
  { name: 'Organic Search', value: 52, color: '#00D4FF' },
  { name: 'Direct', value: 24, color: '#7B2FBE' },
  { name: 'Referral', value: 14, color: '#00FF88' },
  { name: 'Social', value: 10, color: '#FFD700' },
]

const devices = [
  { name: 'Desktop', value: 58, icon: Monitor, color: '#00D4FF' },
  { name: 'Mobile', value: 35, icon: Smartphone, color: '#7B2FBE' },
  { name: 'Tablet', value: 7, icon: Globe, color: '#00FF88' },
]

const statCards = [
  { label: 'Total Sessions', value: '24,820', change: '+18%', color: '#00D4FF', icon: Eye },
  { label: 'Unique Visitors', value: '18,420', change: '+23%', color: '#7B2FBE', icon: Users },
  { label: 'Avg Session Duration', value: '4m 12s', change: '+8%', color: '#00FF88', icon: Clock },
  { label: 'Conversion Rate', value: '2.48%', change: '+0.3%', color: '#FFD700', icon: TrendingUp },
]

const TooltipContent = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[#0F0F24] border border-[#1A1A35] rounded-lg p-3 text-xs shadow-xl">
      <div className="text-white/40 mb-2">{label}</div>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-white/60 capitalize">{p.name}:</span>
          <span className="text-white font-bold">{p.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Analytics</h1>
        <p className="text-white/35 text-sm">Website performance & traffic insights</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${s.color}15`, border: `1px solid ${s.color}25` }}>
                <s.icon className="w-3.5 h-3.5" style={{ color: s.color }} />
              </div>
              <span className="text-[10px] font-mono text-[#00FF88]">↑ {s.change}</span>
            </div>
            <div className="text-2xl font-bold text-white mb-0.5">{s.value}</div>
            <div className="text-white/35 text-[11px]">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Traffic chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="admin-card">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-white font-semibold text-sm">Traffic by Source</h3>
            <p className="text-white/30 text-xs">Last 6 weeks</p>
          </div>
          <div className="flex gap-3">
            {[{ label: 'Organic', color: '#00D4FF' }, { label: 'Direct', color: '#7B2FBE' }, { label: 'Referral', color: '#00FF88' }, { label: 'Social', color: '#FFD700' }].map(s => (
              <div key={s.label} className="flex items-center gap-1.5 text-xs text-white/40">
                <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />{s.label}
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={traffic}>
            <defs>
              {[{ id: 'organic', color: '#00D4FF' }, { id: 'direct', color: '#7B2FBE' }, { id: 'referral', color: '#00FF88' }, { id: 'social', color: '#FFD700' }].map(g => (
                <linearGradient key={g.id} id={g.id} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={g.color} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={g.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1A1A35" />
            <XAxis dataKey="date" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip content={<TooltipContent />} />
            <Area type="monotone" dataKey="organic" stroke="#00D4FF" strokeWidth={1.5} fill="url(#organic)" />
            <Area type="monotone" dataKey="direct" stroke="#7B2FBE" strokeWidth={1.5} fill="url(#direct)" />
            <Area type="monotone" dataKey="referral" stroke="#00FF88" strokeWidth={1.5} fill="url(#referral)" />
            <Area type="monotone" dataKey="social" stroke="#FFD700" strokeWidth={1.5} fill="url(#social)" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Top pages */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="admin-card lg:col-span-2">
          <h3 className="text-white font-semibold text-sm mb-4">Top Pages</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr>
                  {['Page', 'Views', 'Bounce', 'Avg Time'].map(h => (
                    <th key={h} className="text-left pb-3 pr-3 text-[10px] text-white/25 font-mono uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {topPages.map(p => (
                  <tr key={p.page} className="table-row">
                    <td className="py-2.5 pr-3 text-white/60 font-mono text-[10px] max-w-[180px] truncate">{p.page}</td>
                    <td className="py-2.5 pr-3 text-white font-semibold">{p.views.toLocaleString()}</td>
                    <td className="py-2.5 pr-3 text-white/40">{p.bounce}</td>
                    <td className="py-2.5 text-white/40">{p.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Source + Device */}
        <div className="space-y-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="admin-card">
            <h3 className="text-white font-semibold text-sm mb-4">Traffic Sources</h3>
            <ResponsiveContainer width="100%" height={130}>
              <PieChart>
                <Pie data={sources} cx="50%" cy="50%" innerRadius={35} outerRadius={55} paddingAngle={3} dataKey="value">
                  {sources.map((s, i) => <Cell key={i} fill={s.color} opacity={0.85} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {sources.map(s => (
                <div key={s.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ background: s.color }} /><span className="text-white/45">{s.name}</span></div>
                  <span className="text-white font-mono">{s.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="admin-card">
            <h3 className="text-white font-semibold text-sm mb-4">Devices</h3>
            <div className="space-y-3">
              {devices.map(d => (
                <div key={d.name}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2 text-xs text-white/50">
                      <d.icon className="w-3.5 h-3.5" style={{ color: d.color }} />{d.name}
                    </div>
                    <span className="text-white text-xs font-mono">{d.value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#1A1A35] overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${d.value}%`, background: d.color }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
