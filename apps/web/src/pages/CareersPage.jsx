import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { MapPin, Briefcase, Clock, ArrowRight, Search } from 'lucide-react'
import GridGlowBackground from '../components/ui/GridGlowBackground.jsx'

const openings = [
  { title: 'Senior AI/ML Engineer', dept: 'AI Solutions', location: 'Mumbai / Remote', type: 'Full-time', color: '#00D4FF', desc: 'Build and deploy production AI systems including LLMs, recommendation engines, and ML ops pipelines for enterprise clients.' },
  { title: 'Cybersecurity Analyst – SOC', dept: 'Cybersecurity', location: 'Mumbai', type: 'Full-time', color: '#00FF88', desc: 'Monitor, detect, and respond to security incidents in our AI-powered Security Operations Center supporting BFSI clients.' },
  { title: 'Cloud Solutions Architect', dept: 'Cloud', location: 'Mumbai / Remote', type: 'Full-time', color: '#7B2FBE', desc: 'Design and implement multi-cloud architectures across AWS, Azure, and GCP for enterprise banking and healthcare clients.' },
  { title: 'BFSI Technology Consultant', dept: 'IT Consulting', location: 'Mumbai', type: 'Full-time', color: '#FF6B35', desc: 'Lead digital transformation engagements for banking and financial services clients with deep Finacle and CBS expertise.' },
  { title: 'DPDP Compliance Specialist', dept: 'GRC', location: 'Mumbai / Remote', type: 'Full-time', color: '#FFD700', desc: 'Guide enterprise clients through DPDP Act 2023 compliance — data mapping, consent management, and DPA implementation.' },
  { title: 'React Frontend Developer', dept: 'Engineering', location: 'Remote', type: 'Full-time', color: '#00F5FF', desc: 'Build world-class web experiences using React, Framer Motion, and Three.js for our enterprise product suite.' },
  { title: 'DevSecOps Engineer', dept: 'Engineering', location: 'Mumbai / Remote', type: 'Full-time', color: '#E040FB', desc: 'Implement and manage CI/CD pipelines, Kubernetes clusters, and security automation for client platforms.' },
  { title: 'Business Development Manager – BFSI', dept: 'Sales', location: 'Mumbai', type: 'Full-time', color: '#26C6DA', desc: 'Drive new business development in the banking and financial services sector with a strong existing network.' },
]

const perks = [
  { title: 'Remote-First Culture', desc: 'Work from anywhere with flexible hours and async-first collaboration.' },
  { title: 'Learning Budget', desc: '₹50,000 annual learning budget for certifications, courses, and conferences.' },
  { title: 'Cutting-Edge Tech', desc: 'Work with the latest AI, cloud, and cybersecurity technologies from day one.' },
  { title: 'Health & Wellness', desc: 'Comprehensive health insurance for you and your family.' },
  { title: 'Equity Program', desc: 'ESOPs for all full-time employees aligned with company growth.' },
  { title: 'Impact Work', desc: 'Build technology that transforms India\'s banking and healthcare systems.' },
]

export default function CareersPage() {
  const [search, setSearch] = useState('')
  const [dept, setDept] = useState('All')

  const depts = ['All', ...Array.from(new Set(openings.map(o => o.dept)))]
  const filtered = openings.filter(o => {
    const matchDept = dept === 'All' || o.dept === dept
    const matchSearch = o.title.toLowerCase().includes(search.toLowerCase()) || o.dept.toLowerCase().includes(search.toLowerCase())
    return matchDept && matchSearch
  })

  return (
    <>
      <Helmet>
        <title>Careers | TekAgility Systems – Join the AI-First Future</title>
        <meta name="description" content="Join TekAgility Systems and build AI, cybersecurity, and cloud solutions transforming India's enterprises. View open positions." />
      </Helmet>

      <section className="relative min-h-[50vh] flex items-center overflow-hidden pt-20" style={{ background: '#050510' }}>
        <div className="absolute inset-0"><GridGlowBackground backgroundColor="transparent" glowColors={['#00D4FF', '#7B2FBE']} glowCount={8}><div /></GridGlowBackground></div>
        <div className="relative z-10 container-tek px-6 lg:px-12 py-24 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="tag-tek mb-6 mx-auto w-fit">
              <span className="w-2 h-2 rounded-full bg-[#00FF88] animate-pulse" /> {openings.length} Open Positions
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Build the <span className="gradient-text">Future</span><br />with Us
            </h1>
            <p className="text-white/55 text-xl max-w-2xl mx-auto mb-8">
              Join a team of engineers, security experts, and AI specialists shaping the digital transformation of India's enterprises.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16" style={{ background: '#07071A' }}>
        <div className="container-tek px-6 lg:px-12">
          <h2 className="text-2xl font-bold text-white text-center mb-10">Why Join TekAgility</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {perks.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="glass rounded-xl p-4 text-center">
                <div className="w-8 h-8 rounded-lg bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center mx-auto mb-3">
                  <span className="text-[#00D4FF] text-sm font-bold">0{i + 1}</span>
                </div>
                <div className="text-white font-semibold text-xs mb-1">{p.title}</div>
                <div className="text-white/35 text-[10px] leading-relaxed">{p.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job listings */}
      <section className="section-pad" style={{ background: '#050510' }}>
        <div className="container-tek px-6 lg:px-12">
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search roles..." className="w-full pl-12 pr-4 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }} onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.4)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
            </div>
            <div className="flex gap-2 flex-wrap">
              {depts.map(d => (
                <button key={d} onClick={() => setDept(d)} className="px-4 py-2 rounded-xl text-xs font-mono transition-all" style={dept === d ? { background: 'rgba(0,212,255,0.15)', border: '1px solid rgba(0,212,255,0.4)', color: '#00D4FF' } : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.5)' }}>{d}</button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filtered.map((job, i) => (
              <motion.div key={job.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                <div className="card-tek flex flex-col md:flex-row md:items-center gap-6 group cursor-pointer"
                  onMouseEnter={e => e.currentTarget.style.borderColor = `${job.color}25`}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-white font-bold">{job.title}</h3>
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono" style={{ background: `${job.color}12`, color: job.color, border: `1px solid ${job.color}20` }}>{job.dept}</span>
                    </div>
                    <p className="text-white/45 text-sm mb-3">{job.desc}</p>
                    <div className="flex items-center gap-5 text-xs text-white/30">
                      <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3" />{job.location}</span>
                      <span className="flex items-center gap-1.5"><Briefcase className="w-3 h-3" />{job.dept}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" />{job.type}</span>
                    </div>
                  </div>
                  <button className="btn-primary whitespace-nowrap self-start md:self-auto !py-2.5 !text-[10px]">
                    Apply Now <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-white/30">No positions match your search.</div>
          )}

          {/* Open application */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-12 glass-strong rounded-2xl p-8 text-center">
            <h3 className="text-white font-bold text-xl mb-3">Don't see your role?</h3>
            <p className="text-white/50 text-sm mb-6">We're always looking for exceptional talent. Send us your profile and we'll be in touch.</p>
            <a href="mailto:careers@tekagility.com" className="btn-primary">Send Open Application</a>
          </motion.div>
        </div>
      </section>
    </>
  )
}
