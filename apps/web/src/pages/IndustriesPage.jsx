import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Landmark, Building2, Heart, Factory, GraduationCap, Globe, Briefcase, Users, ArrowRight } from 'lucide-react'
import GridGlowBackground from '../components/ui/GridGlowBackground.jsx'

const industries = [
  { icon: Landmark, label: 'Banking & BFSI', href: '/industries/bfsi', color: '#00D4FF',
    desc: 'Core banking transformation, AI-powered fraud detection, RBI compliance, Finacle services, and digital banking platforms.',
    useCases: ['CBS Migration', 'AI Fraud Detection', 'RBI Compliance', 'Net Banking', 'Payment Systems'],
    img: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=600&h=300&fit=crop' },
  { icon: Building2, label: 'Co-operative Banks', href: '/industries/cooperative-banks', color: '#7B2FBE',
    desc: 'Specialized digital transformation for urban and rural co-operative banks — CBS, mobile banking, compliance and more.',
    useCases: ['CBS Implementation', 'Mobile Banking', 'NABARD Compliance', 'Member Portal', 'Loan Management'],
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=300&fit=crop' },
  { icon: Heart, label: 'Healthcare', href: '/industries/healthcare', color: '#00FF88',
    desc: 'HIPAA-compliant digital health platforms, AI diagnostics, hospital information systems and patient experience transformation.',
    useCases: ['HIS Modernization', 'AI Diagnostics', 'Telemedicine', 'HIPAA Compliance', 'Patient Portal'],
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=300&fit=crop' },
  { icon: Factory, label: 'Manufacturing', href: '/industries/manufacturing', color: '#FF6B35',
    desc: 'Industry 4.0 transformation — IoT integration, predictive maintenance, supply chain AI and smart factory platforms.',
    useCases: ['IoT Integration', 'Predictive Maintenance', 'Supply Chain AI', 'Quality Control', 'ERP Transformation'],
    img: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=600&h=300&fit=crop' },
  { icon: GraduationCap, label: 'Education', href: '/industries/education', color: '#00F5FF',
    desc: 'EdTech platforms, LMS modernization, AI-powered personalized learning, and campus digitization solutions.',
    useCases: ['LMS Platform', 'AI Tutoring', 'Campus ERP', 'Online Exams', 'Analytics Dashboard'],
    img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=300&fit=crop' },
  { icon: Globe, label: 'Government', href: '/industries/government', color: '#FFD700',
    desc: 'Digital governance, citizen service portals, data sovereignty, GovTech platforms and e-governance transformation.',
    useCases: ['Citizen Portals', 'Data Sovereignty', 'e-Governance', 'Smart City', 'Compliance Systems'],
    img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=300&fit=crop' },
  { icon: Briefcase, label: 'NBFC', href: '/industries/nbfc', color: '#E040FB',
    desc: 'Digital lending platforms, AI credit scoring, RBI NBFC compliance, and loan origination system transformation.',
    useCases: ['Digital Lending', 'AI Credit Scoring', 'RBI Compliance', 'Loan Origination', 'Collections AI'],
    img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=300&fit=crop' },
  { icon: Users, label: 'BPO & SME', href: '/industries/bpo', color: '#26C6DA',
    desc: 'Process automation, AI helpdesk, cloud migration, and digital operations transformation for BPOs and SMEs.',
    useCases: ['Process Automation', 'AI Helpdesk', 'Cloud Migration', 'CRM Systems', 'Analytics'],
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=300&fit=crop' },
]

export default function IndustriesPage() {
  return (
    <>
      <Helmet>
        <title>Industries | TekAgility Systems – BFSI, Healthcare, Manufacturing & More</title>
        <meta name="description" content="TekAgility Systems serves Banking & BFSI, Co-operative Banks, Healthcare, Manufacturing, Government, Education and more with deep domain expertise." />
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden pt-20" style={{ background: '#050510' }}>
        <div className="absolute inset-0"><GridGlowBackground backgroundColor="transparent" glowColors={['#7B2FBE','#00D4FF']} glowCount={8}><div/></GridGlowBackground></div>
        <div className="relative z-10 container-tek px-6 lg:px-12 py-24 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="tag-tek mb-6 mx-auto w-fit">Industries</div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Powering Every <span className="gradient-text">Sector</span>
            </h1>
            <p className="text-white/55 text-xl max-w-2xl mx-auto leading-relaxed">
              Deep domain expertise across verticals — delivering technology that understands your regulatory, operational, and business context.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries grid */}
      <section className="section-pad" style={{ background: '#07071A' }}>
        <div className="container-tek px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-8">
            {industries.map((ind, i) => (
              <motion.div key={ind.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                <Link to={ind.href} className="block card-tek group overflow-hidden h-full"
                  onMouseEnter={e => e.currentTarget.style.borderColor = `${ind.color}25`}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}>
                  {/* Image */}
                  <div className="relative h-40 -mx-7 -mt-7 mb-6 overflow-hidden rounded-t-xl">
                    <img src={ind.img} alt={ind.label} className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 30%, rgba(5,5,16,0.98) 100%)` }} />
                    <div className="absolute bottom-4 left-7 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${ind.color}18`, border: `1px solid ${ind.color}30` }}>
                        <ind.icon className="w-5 h-5" style={{ color: ind.color }} />
                      </div>
                      <h2 className="text-white font-bold text-lg">{ind.label}</h2>
                    </div>
                  </div>
                  <p className="text-white/45 text-sm leading-relaxed mb-5">{ind.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {ind.useCases.map(u => (
                      <span key={u} className="px-2.5 py-1 rounded-lg text-xs"
                        style={{ background: `${ind.color}0a`, color: `${ind.color}99`, border: `1px solid ${ind.color}15` }}>{u}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: `${ind.color}80` }}>
                    Explore Solutions <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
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
