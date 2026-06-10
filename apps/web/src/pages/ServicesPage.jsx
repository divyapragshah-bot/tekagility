import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Shield, Cloud, Brain, RefreshCw, Lock, FileCheck, Atom, Settings, ArrowRight } from 'lucide-react'
import GridGlowBackground from '../components/ui/GridGlowBackground.jsx'

const services = [
  { icon: RefreshCw, label: 'Digital Transformation', href: '/services/digital-transformation', color: '#00D4FF',
    desc: 'End-to-end digital reinvention — legacy modernization, cloud-native architectures, and intelligent process automation.',
    features: ['Legacy System Modernization', 'Cloud-Native Development', 'Process Automation', 'ERP Transformation', 'API-First Architecture'] },
  { icon: Cloud, label: 'Cloud Solutions', href: '/services/cloud-solutions', color: '#7B2FBE',
    desc: 'Multi-cloud strategy, migration, optimization, and 24/7 managed cloud services for BFSI and enterprise.',
    features: ['Multi-Cloud Strategy', 'Cloud Migration', 'Cost Optimization', 'Cloud Security', 'FinOps'] },
  { icon: Shield, label: 'Cybersecurity', href: '/services/cybersecurity', color: '#00FF88',
    desc: 'Zero trust architecture, AI-powered SOC, VAPT, SASE, and comprehensive threat intelligence services.',
    features: ['Zero Trust Architecture', 'AI-Powered SOC', 'VAPT Testing', 'SASE Implementation', 'Threat Intelligence'] },
  { icon: Brain, label: 'AI Solutions', href: '/services/ai-solutions', color: '#FF6B35',
    desc: 'Custom AI models, LLM integration, AI revenue engines, intelligent automation, and ML Ops platforms.',
    features: ['Custom AI/ML Models', 'LLM Integration', 'AI Revenue Engine', 'ML Ops Pipelines', 'AI Product Engineering'] },
  { icon: Lock, label: 'GRC & Compliance', href: '/services/grc', color: '#00F5FF',
    desc: 'Governance, Risk and Compliance frameworks for BFSI, healthcare and government — RBI, SEBI, ISO 27001, SOC 2.',
    features: ['Risk Assessment', 'ISO 27001', 'SOC 2 Compliance', 'RBI/SEBI Guidelines', 'Audit Management'] },
  { icon: FileCheck, label: 'DPDP Compliance', href: '/services/dpdp-compliance', color: '#FFD700',
    desc: 'India DPDP Act 2023 compliance — data mapping, consent management, DPA appointment, and privacy audits.',
    features: ['DPDP Act Readiness', 'Data Mapping', 'Consent Management', 'DPA Support', 'Privacy Audits'] },
  { icon: Atom, label: 'Quantum Consulting', href: '/services/quantum-consulting', color: '#E040FB',
    desc: 'Quantum readiness assessment, post-quantum cryptography, and future-proof security architecture design.',
    features: ['Quantum Readiness', 'Post-Quantum Crypto', 'NIST Compliance', 'Quantum-Safe Networks', 'Research Advisory'] },
  { icon: Settings, label: 'IT Consulting', href: '/services/it-consulting', color: '#26C6DA',
    desc: 'Strategic IT consulting, enterprise architecture, CTO-as-a-Service, technology roadmaps and vendor management.',
    features: ['IT Strategy', 'Enterprise Architecture', 'CTO-as-a-Service', 'Vendor Management', 'Tech Due Diligence'] },
]

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Services | TekAgility Systems – AI, Cloud, Cybersecurity & More</title>
        <meta name="description" content="TekAgility Systems offers AI solutions, cybersecurity, cloud, digital transformation, GRC, DPDP compliance, quantum consulting and IT consulting for enterprises." />
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden pt-20" style={{ background: '#050510' }}>
        <div className="absolute inset-0"><GridGlowBackground backgroundColor="transparent" glowColors={['#00D4FF','#7B2FBE','#4A00E0']} glowCount={10}><div/></GridGlowBackground></div>
        <div className="relative z-10 container-tek px-6 lg:px-12 py-24 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="tag-tek mb-6 mx-auto w-fit">Our Services</div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Complete <span className="gradient-text">Technology</span><br/>Solutions
            </h1>
            <p className="text-white/55 text-xl max-w-2xl mx-auto leading-relaxed">
              Eight pillars of intelligent technology — designed to transform, secure, and scale your enterprise.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-pad" style={{ background: '#07071A' }}>
        <div className="container-tek px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                <Link to={s.href} className="block card-tek group h-full" style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = `${s.color}25`}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}>
                  <div className="flex items-start gap-5 mb-5">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                      style={{ background: `${s.color}12`, border: `1px solid ${s.color}22` }}>
                      <s.icon className="w-6 h-6" style={{ color: s.color }} />
                    </div>
                    <div>
                      <h2 className="text-white font-bold text-lg mb-1">{s.label}</h2>
                      <p className="text-white/45 text-sm leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {s.features.map(f => (
                      <span key={f} className="px-2.5 py-1 rounded-lg text-xs"
                        style={{ background: `${s.color}0a`, color: `${s.color}99`, border: `1px solid ${s.color}15` }}>
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: `${s.color}80` }}>
                    Learn More <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
