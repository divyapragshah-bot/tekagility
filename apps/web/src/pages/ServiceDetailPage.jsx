import { Helmet } from 'react-helmet-async'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, ChevronRight } from 'lucide-react'
import GridGlowBackground from '../components/ui/GridGlowBackground.jsx'

const serviceData = {
  'digital-transformation': {
    title: 'Digital Transformation',
    tagline: 'Reinvent your enterprise from core to cloud',
    color: '#00D4FF',
    heroImg: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=600&fit=crop',
    overview: 'We architect and execute end-to-end digital transformation journeys — modernizing legacy systems, building cloud-native applications, and automating business processes to deliver measurable competitive advantage.',
    offerings: [
      { title: 'Legacy System Modernization', desc: 'Migrate from monolithic to microservices architecture without disrupting operations.' },
      { title: 'Cloud-Native Development', desc: 'Design and build scalable, resilient applications using modern cloud-native patterns.' },
      { title: 'Intelligent Process Automation', desc: 'Deploy RPA and AI-driven automation to eliminate manual workflows at scale.' },
      { title: 'ERP & CRM Transformation', desc: 'SAP, Oracle, and custom ERP modernization with AI augmentation layers.' },
      { title: 'API-First Architecture', desc: 'Build composable, API-driven ecosystems enabling rapid partner integrations.' },
      { title: 'DevSecOps Implementation', desc: 'Embed security and quality into every stage of your software delivery pipeline.' },
    ],
    benefits: ['40% reduction in operational costs', '3x faster time-to-market', '80% improvement in process efficiency', 'Zero-downtime migration', 'Scalable architecture for 10x growth'],
    faqs: [
      { q: 'How long does a digital transformation project take?', a: 'Typical engagements range from 3 months for targeted modernization to 18+ months for enterprise-wide transformation, depending on scope and complexity.' },
      { q: 'Do you handle data migration?', a: 'Yes. We provide comprehensive data migration services including mapping, cleansing, validation, and cutover planning to ensure zero data loss.' },
      { q: 'What industries do you serve?', a: 'We specialize in BFSI, healthcare, manufacturing, government, and enterprise sectors across India.' },
    ],
  },
  'cybersecurity': {
    title: 'Cybersecurity',
    tagline: 'Zero trust. Total visibility. Complete protection.',
    color: '#00FF88',
    heroImg: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=600&fit=crop',
    overview: 'Our cybersecurity practice delivers enterprise-grade protection through AI-powered threat detection, zero trust architecture, VAPT services, and managed security operations — purpose-built for BFSI and regulated industries.',
    offerings: [
      { title: 'AI-Powered SOC', desc: 'Round-the-clock security operations with ML-driven threat detection and automated response.' },
      { title: 'Zero Trust Architecture', desc: 'Design and implement NIST-aligned Zero Trust frameworks across your enterprise.' },
      { title: 'VAPT Services', desc: 'Comprehensive vulnerability assessment and penetration testing for applications, networks and cloud.' },
      { title: 'SASE Implementation', desc: 'Secure Access Service Edge deployment for distributed workforce and branch connectivity.' },
      { title: 'Threat Intelligence', desc: 'Real-time threat feeds, dark web monitoring, and adversary intelligence reporting.' },
      { title: 'Incident Response', desc: '24/7 incident response and forensic investigation with guaranteed SLAs.' },
    ],
    benefits: ['99.9% threat detection accuracy', '< 15 min mean time to respond', 'RBI/SEBI compliance assured', 'Reduced security overhead by 60%', 'ISO 27001 readiness'],
    faqs: [
      { q: 'What is an AI-Powered SOC?', a: 'An AI-Powered Security Operations Center uses machine learning to analyze billions of security events, detect threats in real-time, and automate response — far faster than traditional SOCs.' },
      { q: 'How does Zero Trust work for banks?', a: 'Zero Trust assumes no user or system is trusted by default. Every access request is verified based on identity, device health, location, and behavior — critical for protecting banking data.' },
      { q: 'Do you offer DPDP compliance as part of cybersecurity?', a: 'Yes. Our cybersecurity engagements include data privacy assessment and DPDP Act 2023 compliance readiness.' },
    ],
  },
  'ai-solutions': {
    title: 'AI Solutions',
    tagline: 'Intelligence that drives measurable business outcomes',
    color: '#FF6B35',
    heroImg: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&h=600&fit=crop',
    overview: 'From custom AI model development to enterprise LLM deployment, our AI Solutions practice builds production-grade intelligent systems that automate decisions, predict outcomes, and generate revenue at scale.',
    offerings: [
      { title: 'AI Revenue Growth Engine', desc: 'AI-powered sales intelligence, lead scoring, and revenue optimization platform.' },
      { title: 'Enterprise LLM Integration', desc: 'Deploy and fine-tune large language models on your proprietary data securely.' },
      { title: 'AI ITSM Platform', desc: 'Intelligent IT service management with automated ticket classification and resolution.' },
      { title: 'AI Customer Helpdesk', desc: 'Conversational AI helpdesk reducing support costs by 70% while improving CSAT.' },
      { title: 'ML Ops Pipelines', desc: 'End-to-end ML lifecycle management — from experimentation to production monitoring.' },
      { title: 'AI Product Engineering', desc: 'Build AI-native products with embedded intelligence from day one.' },
    ],
    benefits: ['10x faster insight generation', '70% reduction in support costs', 'Predictive accuracy > 95%', 'Production AI in weeks, not months', 'Enterprise-grade security and compliance'],
    faqs: [
      { q: 'What is the AI Revenue Growth Engine?', a: 'It is a proprietary AI platform that analyzes customer behavior, market signals, and sales data to identify revenue opportunities, score leads, and recommend optimal sales actions in real-time.' },
      { q: 'How do you ensure AI data privacy?', a: 'We deploy AI models within your secure environment — no customer data leaves your perimeter. All models are trained on anonymized data with full audit trails.' },
      { q: 'How long to deploy an AI solution?', a: 'Depending on complexity, our AI deployments range from 4 weeks for pre-built solutions to 6 months for fully custom enterprise platforms.' },
    ],
  },
  'cloud-solutions': {
    title: 'Cloud Solutions',
    tagline: 'Multi-cloud mastery for enterprise agility',
    color: '#7B2FBE',
    heroImg: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop',
    overview: 'We design, migrate, and manage multi-cloud environments across AWS, Azure, and GCP — with deep expertise in BFSI cloud compliance, cost optimization, and high-availability architectures.',
    offerings: [
      { title: 'Cloud Strategy & Assessment', desc: 'Cloud readiness assessment and roadmap aligned with your business objectives.' },
      { title: 'Cloud Migration', desc: 'Lift-and-shift, re-platform, and re-architect migrations with zero-downtime execution.' },
      { title: 'Multi-Cloud Management', desc: 'Unified management layer across AWS, Azure, GCP, and private cloud environments.' },
      { title: 'Cloud Security & Compliance', desc: 'Cloud-native security controls meeting RBI cloud guidelines for BFSI.' },
      { title: 'FinOps & Cost Optimization', desc: 'Reduce cloud spend by 30-40% through intelligent resource management.' },
      { title: 'Managed Cloud Services', desc: '24/7 cloud operations, monitoring, and incident management with SLA guarantees.' },
    ],
    benefits: ['40% average cost reduction', 'Sub-millisecond latency', 'RBI cloud compliance', '99.99% uptime SLA', 'Elastic scaling for peak loads'],
    faqs: [
      { q: 'Which cloud providers do you support?', a: 'We are multi-cloud specialists covering AWS, Microsoft Azure, Google Cloud Platform, and hybrid/private cloud environments.' },
      { q: 'Do you comply with RBI cloud guidelines for banks?', a: 'Yes. Our cloud frameworks are designed specifically to meet RBI\'s cloud adoption guidelines for regulated financial institutions.' },
      { q: 'How do you handle data sovereignty?', a: 'All data residency requirements are met through region-locked deployments with encryption-at-rest and in-transit, with full audit logging.' },
    ],
  },
}

const defaultService = {
  title: 'Service', tagline: 'Coming soon', color: '#00D4FF',
  heroImg: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=600&fit=crop',
  overview: 'Details for this service will be available soon. Please contact us for more information.',
  offerings: [], benefits: [], faqs: [],
}

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = serviceData[slug] || { ...defaultService, title: slug?.replace(/-/g, ' ') }

  return (
    <>
      <Helmet>
        <title>{service.title} | TekAgility Systems</title>
        <meta name="description" content={`${service.tagline} - ${service.overview?.slice(0, 150)}`} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org", "@type": "Service",
          "name": service.title, "provider": { "@type": "Organization", "name": "TekAgility Systems" },
          "description": service.overview,
        })}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden pt-20" style={{ background: '#050510' }}>
        <div className="absolute inset-0">
          <img src={service.heroImg} alt={service.title} className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #050510 40%, rgba(5,5,16,0.7) 100%)' }} />
          <GridGlowBackground backgroundColor="transparent" glowColors={[service.color, '#7B2FBE']} glowCount={8}><div/></GridGlowBackground>
        </div>
        <div className="relative z-10 container-tek px-6 lg:px-12 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 mb-4 text-sm text-white/40">
              <Link to="/services" className="hover:text-white transition-colors">Services</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span style={{ color: service.color }}>{service.title}</span>
            </div>
            <div className="tag-tek mb-4 w-fit" style={{ borderColor: `${service.color}30`, color: service.color, background: `${service.color}10` }}>
              {service.title}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">{service.tagline}</h1>
            <p className="text-white/55 text-lg max-w-2xl leading-relaxed mb-8">{service.overview}</p>
            <div className="flex gap-4">
              <Link to="/contact" className="btn-primary">Book Consultation <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/assessments/cybersecurity" className="btn-ghost">Free Assessment</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Offerings */}
      {service.offerings.length > 0 && (
        <section className="section-pad" style={{ background: '#07071A' }}>
          <div className="container-tek px-6 lg:px-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">What We Deliver</h2>
              <div className="h-0.5 w-20 rounded-full" style={{ background: service.color }} />
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.offerings.map((o, i) => (
                <motion.div key={o.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="card-tek group">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-4" style={{ background: `${service.color}12`, border: `1px solid ${service.color}22` }}>
                    <span className="font-display text-xs font-bold" style={{ color: service.color }}>0{i + 1}</span>
                  </div>
                  <h3 className="text-white font-bold mb-2">{o.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed">{o.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Benefits */}
      {service.benefits.length > 0 && (
        <section className="section-pad" style={{ background: '#050510' }}>
          <div className="container-tek px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Key Outcomes</h2>
                <div className="space-y-4">
                  {service.benefits.map((b) => (
                    <div key={b} className="flex items-center gap-3 glass rounded-xl px-5 py-4">
                      <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: service.color }} />
                      <span className="text-white/80 text-sm font-medium">{b}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="glass-strong rounded-2xl p-8">
                <h3 className="text-white font-bold text-xl mb-4">Ready to get started?</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">Our experts are ready to assess your current state and propose a tailored solution. Book a free 30-minute consultation today.</p>
                <div className="space-y-3">
                  <Link to="/contact" className="btn-primary w-full justify-center">Book Free Consultation</Link>
                  <Link to={`/assessments/${slug}`} className="btn-ghost w-full justify-center">Take Free Assessment</Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {service.faqs.length > 0 && (
        <section className="section-pad" style={{ background: '#07071A' }}>
          <div className="container-tek px-6 lg:px-12 max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
              <div className="tag-tek mb-4 w-fit">FAQs</div>
              <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
            </motion.div>
            <div className="space-y-4">
              {service.faqs.map((faq, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="card-tek">
                  <h3 className="text-white font-semibold mb-3">{faq.q}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
