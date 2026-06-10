import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FileText, BookOpen, Download, Video, ArrowRight, ExternalLink } from 'lucide-react'
import GridGlowBackground from '../components/ui/GridGlowBackground.jsx'

const resourceTypes = [
  { icon: FileText, label: 'Case Studies', color: '#00D4FF', count: 12 },
  { icon: BookOpen, label: 'Whitepapers', color: '#7B2FBE', count: 8 },
  { icon: Download, label: 'Downloads', color: '#00FF88', count: 15 },
  { icon: Video, label: 'Webinars', color: '#FFD700', count: 6 },
]

const resources = [
  { type: 'Case Study', title: 'How a Major Co-operative Bank Modernized CBS in 10 Weeks', category: 'BFSI', color: '#00D4FF', img: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=400&h=200&fit=crop', desc: 'Zero downtime migration of 50,000+ accounts from legacy ABCBS to Finacle with full RBI audit trail.' },
  { type: 'Whitepaper', title: 'DPDP Act 2023: Complete Compliance Roadmap for Enterprises', category: 'Compliance', color: '#FFD700', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop', desc: 'A comprehensive 40-page guide to understanding and implementing DPDP Act requirements.' },
  { type: 'Case Study', title: 'AI-Powered SOC Reduces Security Incidents by 73% for NBFC', category: 'Cybersecurity', color: '#00FF88', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=200&fit=crop', desc: 'Deployment of TekAgility\'s AI SOC platform for a leading NBFC with 1,000+ endpoints.' },
  { type: 'Whitepaper', title: 'Post-Quantum Cryptography: Preparing Indian Banks for the Quantum Era', category: 'Quantum', color: '#E040FB', img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop', desc: 'How banks should plan their transition to NIST-approved post-quantum cryptography standards.' },
  { type: 'Case Study', title: 'Digital Transformation of a 200-Branch Manufacturing Company', category: 'Manufacturing', color: '#FF6B35', img: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=400&h=200&fit=crop', desc: 'Full ERP replacement, IoT integration and supply chain AI deployment in 9 months.' },
  { type: 'Download', title: 'Cloud Migration Checklist for BFSI — 50 Critical Checkpoints', category: 'Cloud', color: '#7B2FBE', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop', desc: 'Free downloadable checklist covering RBI compliance, security, and business continuity for cloud migrations.' },
]

export default function ResourcesPage() {
  return (
    <>
      <Helmet>
        <title>Resources | TekAgility Systems – Case Studies, Whitepapers & More</title>
        <meta name="description" content="Download case studies, whitepapers, and guides on AI, cybersecurity, cloud, BFSI transformation, and DPDP compliance from TekAgility Systems." />
      </Helmet>

      <section className="relative min-h-[45vh] flex items-center overflow-hidden pt-20" style={{ background: '#050510' }}>
        <div className="absolute inset-0"><GridGlowBackground backgroundColor="transparent" glowColors={['#7B2FBE', '#00D4FF']} glowCount={8}><div /></GridGlowBackground></div>
        <div className="relative z-10 container-tek px-6 lg:px-12 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="tag-tek mb-6 mx-auto w-fit">Resources</div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-5 leading-tight">Knowledge <span className="gradient-text">Hub</span></h1>
            <p className="text-white/55 text-lg max-w-xl mx-auto">Case studies, whitepapers, tools, and guides to accelerate your technology decisions.</p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12" style={{ background: '#07071A' }}>
        <div className="container-tek px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {resourceTypes.map((r, i) => (
              <motion.div key={r.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass-blue rounded-xl p-5 text-center">
                <div className="w-10 h-10 mx-auto mb-3 rounded-xl flex items-center justify-center" style={{ background: `${r.color}12`, border: `1px solid ${r.color}22` }}>
                  <r.icon className="w-4 h-4" style={{ color: r.color }} />
                </div>
                <div className="font-display text-2xl font-bold mb-1" style={{ color: r.color }}>{r.count}+</div>
                <div className="text-white/45 text-xs">{r.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources grid */}
      <section className="section-pad" style={{ background: '#050510' }}>
        <div className="container-tek px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((r, i) => (
              <motion.div key={r.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <div className="card-tek group overflow-hidden h-full cursor-pointer"
                  onMouseEnter={e => e.currentTarget.style.borderColor = `${r.color}25`}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}>
                  <div className="relative h-36 -mx-7 -mt-7 mb-5 overflow-hidden rounded-t-xl">
                    <img src={r.img} alt={r.title} className="w-full h-full object-cover opacity-30 group-hover:opacity-45 group-hover:scale-105 transition-all duration-500" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 20%, rgba(5,5,16,0.98) 100%)' }} />
                    <div className="absolute top-3 left-7 flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono" style={{ background: `${r.color}18`, color: r.color, border: `1px solid ${r.color}22` }}>{r.type}</span>
                      <span className="text-[9px] text-white/30">{r.category}</span>
                    </div>
                  </div>
                  <h3 className="text-white font-bold text-sm mb-2 leading-snug">{r.title}</h3>
                  <p className="text-white/40 text-xs leading-relaxed mb-5">{r.desc}</p>
                  <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: `${r.color}80` }}>
                    {r.type === 'Download' ? <><Download className="w-3.5 h-3.5" /> Download Free</> : <><ExternalLink className="w-3.5 h-3.5" /> Read Now</>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
