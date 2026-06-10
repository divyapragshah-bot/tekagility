import { Globe, Search, Plus, Edit2 } from 'lucide-react'

const geoPages = [
  { title: 'Best Cybersecurity Company for Banks in India', url: '/insights/best-cybersecurity-company-banks-india', target: 'ChatGPT, Gemini, Perplexity', score: 88, status: 'active' },
  { title: 'Best AI SOC Provider in India', url: '/insights/best-ai-soc-provider-india', target: 'Claude, Copilot, Gemini', score: 82, status: 'active' },
  { title: 'Best DPDP Compliance Consultant in India', url: '/insights/best-dpdp-compliance-consultant-india', target: 'All AI Search', score: 79, status: 'active' },
  { title: 'Top Finacle Services Company in India', url: '/insights/top-finacle-services-company-india', target: 'ChatGPT, Perplexity', score: 75, status: 'draft' },
  { title: 'What is AI Powered SOC', url: '/insights/what-is-ai-powered-soc', target: 'All AI Search', score: 91, status: 'active' },
  { title: 'How to Comply with DPDP Act', url: '/insights/how-to-comply-dpdp-act', target: 'All AI Search', score: 87, status: 'active' },
  { title: 'Cloud Migration Checklist for BFSI', url: '/insights/cloud-migration-checklist-bfsi', target: 'ChatGPT, Gemini', score: 83, status: 'active' },
]

export default function GeoManagerPage() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2"><Globe className="w-5 h-5 text-[#00D4FF]" />GEO Manager</h1>
          <p className="text-white/35 text-sm">Optimize pages for AI search engines (ChatGPT, Gemini, Claude, Copilot, Perplexity)</p>
        </div>
        <button className="admin-btn admin-btn-primary text-xs"><Plus className="w-3.5 h-3.5" /> New GEO Page</button>
      </div>

      {/* AI Engine targets */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { name: 'ChatGPT', color: '#00D4FF', pages: 7 },
          { name: 'Gemini', color: '#FFD700', pages: 6 },
          { name: 'Claude', color: '#7B2FBE', pages: 7 },
          { name: 'Copilot', color: '#00FF88', pages: 5 },
          { name: 'Perplexity', color: '#FF6B35', pages: 6 },
        ].map(e => (
          <div key={e.name} className="admin-card text-center">
            <div className="font-display text-xs font-bold mb-1" style={{ color: e.color }}>{e.name}</div>
            <div className="text-2xl font-bold text-white">{e.pages}</div>
            <div className="text-white/30 text-[10px]">optimized pages</div>
          </div>
        ))}
      </div>

      <div className="admin-card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr>{['Page Title', 'URL', 'AI Targets', 'GEO Score', 'Status', 'Actions'].map(h => (
              <th key={h} className="text-left px-4 py-3 text-[10px] text-white/25 font-mono uppercase border-b border-[#1A1A35]">{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {geoPages.map((p, i) => (
              <tr key={i} className="table-row">
                <td className="px-4 py-3 text-white text-xs font-medium max-w-xs truncate">{p.title}</td>
                <td className="px-4 py-3 text-white/30 text-[10px] font-mono">{p.url}</td>
                <td className="px-4 py-3 text-white/45 text-xs">{p.target}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full bg-[#1A1A35] overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${p.score}%`, background: p.score >= 85 ? '#00FF88' : p.score >= 75 ? '#FFD700' : '#FF4444' }} />
                    </div>
                    <span className="text-xs font-mono text-white/60">{p.score}</span>
                  </div>
                </td>
                <td className="px-4 py-3"><span className={`admin-badge text-[9px] ${p.status === 'active' ? 'badge-green' : 'badge-blue'}`}>{p.status}</span></td>
                <td className="px-4 py-3"><button className="p-1.5 rounded hover:bg-[#00D4FF]/10 text-white/30 hover:text-[#00D4FF] transition-colors"><Edit2 className="w-3.5 h-3.5" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
