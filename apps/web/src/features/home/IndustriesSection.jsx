import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Landmark, Building2, Heart, Factory, GraduationCap, Globe, Briefcase, ArrowRight } from 'lucide-react'

const industries = [
  { icon: Landmark, label: 'Banking & BFSI', href: '/industries/bfsi', color: '#00D4FF',
    desc: 'Core banking, Finacle services, AI-powered fraud detection and RBI compliance for banks and NBFCs.',
    stats: '150+ Banks Served' },
  { icon: Building2, label: 'Co-operative Banks', href: '/industries/cooperative-banks', color: '#7B2FBE',
    desc: 'Specialized CBS migration, regulatory compliance, and digital transformation for co-operative banks.',
    stats: '80+ Co-op Banks' },
  { icon: Heart, label: 'Healthcare', href: '/industries/healthcare', color: '#00FF88',
    desc: 'HIPAA-compliant data platforms, AI diagnostics, and digital health transformation.',
    stats: '50+ Hospitals' },
  { icon: Factory, label: 'Manufacturing', href: '/industries/manufacturing', color: '#FF6B35',
    desc: 'Industry 4.0 enablement, IoT integration, predictive maintenance and supply chain AI.',
    stats: '40+ Manufacturers' },
  { icon: GraduationCap, label: 'Education', href: '/industries/education', color: '#00F5FF',
    desc: 'EdTech platforms, LMS modernization and AI-powered personalized learning systems.',
    stats: '30+ Institutions' },
  { icon: Globe, label: 'Government', href: '/industries/government', color: '#FFD700',
    desc: 'Digital governance, citizen portals, data sovereignty and GovTech transformation.',
    stats: '20+ Govt Bodies' },
  { icon: Briefcase, label: 'Enterprise', href: '/industries/enterprise', color: '#E040FB',
    desc: 'ERP transformation, enterprise AI, workforce automation and IT infrastructure modernization.',
    stats: '200+ Enterprises' },
]

export default function IndustriesSection() {
  const [hovered, setHovered] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative section-pad overflow-hidden" style={{ background: '#07071A' }}>
      <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#7B2FBE]/40 to-transparent" />

      <div className="container-tek px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="tag-tek mb-5 mx-auto w-fit">Industries We Transform</div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
            Powering Every <span className="gradient-text">Sector</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Deep domain expertise across verticals — delivering measurable outcomes where it matters most.
          </p>
        </motion.div>

        {/* Industry grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-14">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              onMouseEnter={() => setHovered(ind.label)}
              onMouseLeave={() => setHovered(null)}
              className="relative group"
            >
              <Link to={ind.href} className="block h-full card-tek" style={{
                borderColor: hovered === ind.label ? `${ind.color}30` : 'rgba(255,255,255,0.06)'
              }}>
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${ind.color}12`, border: `1px solid ${ind.color}22` }}>
                  <ind.icon className="w-5 h-5" style={{ color: ind.color }} />
                </div>

                <h3 className="text-white font-bold text-sm mb-2">{ind.label}</h3>
                <p className="text-white/40 text-xs leading-relaxed mb-4">{ind.desc}</p>

                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono" style={{ color: `${ind.color}80` }}>{ind.stats}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: ind.color }} />
                </div>

                {/* Bottom glow line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `linear-gradient(90deg, transparent, ${ind.color}60, transparent)` }} />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <Link to="/industries" className="btn-primary">
            Explore All Industries <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
