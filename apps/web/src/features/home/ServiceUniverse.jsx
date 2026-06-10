import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Shield, Cloud, Brain, RefreshCw, Lock, FileCheck, Atom, Settings, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: RefreshCw, label: 'Digital Transformation', short: 'DX',
    href: '/services/digital-transformation', color: '#00D4FF',
    desc: 'End-to-end digital reinvention — from legacy modernization to cloud-native architectures.',
    tags: ['ERP', 'Legacy Migration', 'Process Automation'],
  },
  {
    icon: Cloud, label: 'Cloud Solutions', short: 'CLD',
    href: '/services/cloud-solutions', color: '#7B2FBE',
    desc: 'Multi-cloud strategy, migration, optimization and managed cloud services for BFSI and enterprise.',
    tags: ['AWS', 'Azure', 'GCP', 'Hybrid'],
  },
  {
    icon: Shield, label: 'Cybersecurity', short: 'SEC',
    href: '/services/cybersecurity', color: '#00FF88',
    desc: 'Zero trust architecture, AI-powered SOC, threat intelligence and VAPT services.',
    tags: ['VAPT', 'SOC', 'SASE', 'Zero Trust'],
  },
  {
    icon: Brain, label: 'AI Solutions', short: 'AI',
    href: '/services/ai-solutions', color: '#FF6B35',
    desc: 'Custom AI models, LLM integration, AI revenue engines and intelligent automation platforms.',
    tags: ['LLM', 'ML Ops', 'AI Agents', 'RAG'],
  },
  {
    icon: Lock, label: 'GRC & Compliance', short: 'GRC',
    href: '/services/grc', color: '#00F5FF',
    desc: 'Governance, Risk and Compliance frameworks tailored for BFSI, healthcare and government sectors.',
    tags: ['ISO 27001', 'SOC 2', 'RBI', 'SEBI'],
  },
  {
    icon: FileCheck, label: 'DPDP Compliance', short: 'DPDP',
    href: '/services/dpdp-compliance', color: '#FFD700',
    desc: 'India DPDP Act 2023 readiness — data mapping, consent management, and DPA compliance.',
    tags: ['DPDP Act', 'Data Privacy', 'Consent', 'DPA'],
  },
  {
    icon: Atom, label: 'Quantum Consulting', short: 'QC',
    href: '/services/quantum-consulting', color: '#E040FB',
    desc: 'Quantum readiness assessment, post-quantum cryptography and future-proof security frameworks.',
    tags: ['PQC', 'Quantum Safe', 'NIST'],
  },
  {
    icon: Settings, label: 'IT Consulting', short: 'ITC',
    href: '/services/it-consulting', color: '#26C6DA',
    desc: 'Strategic IT consulting, enterprise architecture, technology roadmaps and vendor management.',
    tags: ['Architecture', 'ITIL', 'Strategy', 'CTO-as-Service'],
  },
]

function ServiceCard({ service, index, isActive, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.6 }}
      onClick={onClick}
      className="holo-card p-6 cursor-pointer group"
      style={{ borderColor: isActive ? `${service.color}40` : 'rgba(255,255,255,0.07)' }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-5">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
          style={{ background: `${service.color}15`, border: `1px solid ${service.color}25` }}>
          <service.icon className="w-5 h-5" style={{ color: service.color }} />
        </div>
        <div className="font-display text-[9px] tracking-widest opacity-30 mt-1"
          style={{ color: service.color }}>{service.short}</div>
      </div>

      <h3 className="text-white font-bold text-base mb-2 group-hover:text-white transition-colors">{service.label}</h3>
      <p className="text-white/45 text-xs leading-relaxed mb-4">{service.desc}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {service.tags.map(t => (
          <span key={t} className="px-2 py-0.5 rounded text-[9px] tracking-wide"
            style={{ background: `${service.color}10`, color: `${service.color}bb`, border: `1px solid ${service.color}18` }}>
            {t}
          </span>
        ))}
      </div>

      <Link to={service.href}
        className="flex items-center gap-2 text-xs font-semibold transition-colors"
        style={{ color: `${service.color}80` }}
        onMouseEnter={e => e.currentTarget.style.color = service.color}
        onMouseLeave={e => e.currentTarget.style.color = `${service.color}80`}
      >
        Explore <ArrowRight className="w-3 h-3" />
      </Link>

      {/* Active indicator */}
      {isActive && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-xl"
          style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }} />
      )}
    </motion.div>
  )
}

export default function ServiceUniverse() {
  const [active, setActive] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative section-pad overflow-hidden" style={{ background: '#050510' }}>
      {/* Decorative */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(74,0,224,0.07) 0%, transparent 65%)' }} />

      <div className="container-tek px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="tag-tek mb-5 mx-auto w-fit">Service Universe</div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
            Complete <span className="gradient-text">Technology</span> Ecosystem
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Eight pillars of intelligent technology — seamlessly integrated to power your enterprise transformation.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {services.map((s, i) => (
            <ServiceCard
              key={s.label} service={s} index={i}
              isActive={active === s.label}
              onClick={() => setActive(active === s.label ? null : s.label)}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-center"
        >
          <Link to="/services" className="btn-primary">
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
