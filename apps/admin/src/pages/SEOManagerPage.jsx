import { useState } from 'react'
import { Search, Globe, Tag, CheckCircle, AlertCircle, XCircle } from 'lucide-react'

const pages = [
  { page: 'Home', url: '/', metaTitle: 'TekAgility Systems | Intelligent. Scalable. Secure.', metaDesc: 'AI, Cybersecurity, Cloud, Digital Transformation and Quantum Consulting for Future-Ready Enterprises.', score: 95, issues: [] },
  { page: 'Cybersecurity', url: '/services/cybersecurity', metaTitle: 'Cybersecurity Services | TekAgility Systems', metaDesc: 'Zero trust architecture, AI-powered SOC, VAPT, SASE for BFSI and enterprise.', score: 88, issues: ['Missing FAQ schema'] },
  { page: 'AI Solutions', url: '/services/ai-solutions', metaTitle: 'AI Solutions | TekAgility Systems', metaDesc: 'Custom AI models, LLM integration, AI revenue engines for enterprise.', score: 91, issues: [] },
  { page: 'BFSI Industry', url: '/industries/bfsi', metaTitle: 'Banking & BFSI Technology | TekAgility Systems', metaDesc: 'Core banking transformation, AI fraud detection, RBI compliance for banks.', score: 82, issues: ['Alt text missing on 2 images', 'H1 tag optimization'] },
  { page: 'DPDP Compliance', url: '/services/dpdp-compliance', metaTitle: 'DPDP Compliance | TekAgility Systems', metaDesc: 'India DPDP Act 2023 readiness — data mapping, consent management, DPA.', score: 78, issues: ['Needs breadcrumb schema', 'Internal links insufficient'] },
  { page: 'Contact', url: '/contact', metaTitle: 'Contact TekAgility Systems', metaDesc: 'Contact TekAgility for AI, cybersecurity, cloud consulting. Book free assessment.', score: 93, issues: [] },
]

const scoreColor = (s) => s >= 90 ? '#00FF88' : s >= 75 ? '#FFD700' : '#FF4444'
const scoreIcon = (s) => s >= 90 ? CheckCircle : s >= 75 ? AlertCircle : XCircle

export default function SEOManagerPage() {
  const [selected, setSelected] = useState(pages[0])

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-white">SEO Manager</h1>
        <p className="text-white/35 text-sm">Manage meta tags, schema, and SEO scores for all pages</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        {/* Page list */}
        <div className="lg:col-span-2 space-y-2">
          {pages.map(p => {
            const Icon = scoreIcon(p.score)
            return (
              <div key={p.url} onClick={() => setSelected(p)}
                className={`admin-card cursor-pointer transition-all ${selected.url === p.url ? 'border-[#00D4FF]/30 bg-[#00D4FF]/5' : 'hover:border-white/15'}`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white text-sm font-medium">{p.page}</span>
                  <div className="flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5" style={{ color: scoreColor(p.score) }} />
                    <span className="text-xs font-bold font-mono" style={{ color: scoreColor(p.score) }}>{p.score}</span>
                  </div>
                </div>
                <div className="text-white/30 text-[10px] font-mono">{p.url}</div>
                <div className="mt-2 h-1 rounded-full bg-[#1A1A35] overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${p.score}%`, background: scoreColor(p.score) }} />
                </div>
              </div>
            )
          })}
        </div>

        {/* Editor */}
        <div className="lg:col-span-3 space-y-4">
          <div className="admin-card">
            <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#00D4FF]" /> {selected.page} — SEO Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] text-white/30 font-mono uppercase mb-1.5">Meta Title <span className="text-white/20">({selected.metaTitle.length}/60)</span></label>
                <input defaultValue={selected.metaTitle} className="admin-input text-sm" />
                <div className="mt-1 h-0.5 rounded-full bg-[#1A1A35] overflow-hidden">
                  <div className="h-full rounded-full bg-[#00D4FF]" style={{ width: `${Math.min(100, (selected.metaTitle.length / 60) * 100)}%` }} />
                </div>
              </div>
              <div>
                <label className="block text-[10px] text-white/30 font-mono uppercase mb-1.5">Meta Description <span className="text-white/20">({selected.metaDesc.length}/160)</span></label>
                <textarea defaultValue={selected.metaDesc} rows={3} className="admin-input text-sm resize-none" />
              </div>
              <div>
                <label className="block text-[10px] text-white/30 font-mono uppercase mb-1.5">Canonical URL</label>
                <input defaultValue={`https://tekagility.com${selected.url}`} className="admin-input text-xs font-mono" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-white/30 font-mono uppercase mb-1.5">OG Title</label>
                  <input defaultValue={selected.metaTitle} className="admin-input text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] text-white/30 font-mono uppercase mb-1.5">Twitter Card</label>
                  <select className="admin-input text-xs"><option style={{ background: '#0F0F24' }}>summary_large_image</option><option style={{ background: '#0F0F24' }}>summary</option></select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] text-white/30 font-mono uppercase mb-1.5">Schema Types</label>
                <div className="flex flex-wrap gap-2">
                  {['Organization', 'Service', 'FAQPage', 'BreadcrumbList', 'WebPage'].map(s => (
                    <label key={s} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" defaultChecked={['Organization', 'WebPage'].includes(s)} className="accent-[#00D4FF]" />
                      <span className="text-xs text-white/50">{s}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <button className="admin-btn admin-btn-primary text-xs">Save Changes</button>
                <button className="admin-btn text-white/40 border border-[#1A1A35] text-xs">Preview</button>
              </div>
            </div>
          </div>

          {/* Issues */}
          {selected.issues.length > 0 && (
            <div className="admin-card border-yellow-500/20">
              <h3 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#FFD700]" /> SEO Issues ({selected.issues.length})
              </h3>
              <div className="space-y-2">
                {selected.issues.map(issue => (
                  <div key={issue} className="flex items-center gap-3 text-sm text-white/60 py-2 border-b border-[#1A1A35] last:border-0">
                    <AlertCircle className="w-3.5 h-3.5 text-[#FFD700] flex-shrink-0" /> {issue}
                    <button className="ml-auto text-xs text-[#00D4FF] hover:underline">Fix</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
