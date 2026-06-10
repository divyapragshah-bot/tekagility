import { Helmet } from 'react-helmet-async'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, ChevronRight } from 'lucide-react'
import GridGlowBackground from '../components/ui/GridGlowBackground.jsx'

const industryData = {
  bfsi: {
    title: 'Banking & BFSI',
    tagline: 'Intelligent transformation for the modern financial institution',
    color: '#00D4FF',
    heroImg: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=1200&h=600&fit=crop',
    overview: 'With 25+ years of BFSI domain expertise, TekAgility Systems is India\'s most trusted technology partner for banks, NBFCs, and financial institutions. From core banking transformation to AI-powered fraud detection, we deliver solutions that comply with RBI, SEBI and global regulations.',
    solutions: [
      { title: 'Core Banking System (CBS) Modernization', desc: 'Upgrade or migrate from legacy CBS to modern platforms including Finacle, Temenos, and cloud-native solutions.' },
      { title: 'AI-Powered Fraud Detection', desc: 'Real-time transaction monitoring with ML models achieving 99.7% detection accuracy with minimal false positives.' },
      { title: 'Digital Banking Platform', desc: 'Mobile-first, omni-channel banking experiences that delight customers and reduce branch load.' },
      { title: 'Regulatory Compliance Automation', desc: 'Automated RBI reporting, SEBI compliance, Basel III, and AML/KYC workflow automation.' },
      { title: 'Payment System Modernization', desc: 'UPI, RTGS, NEFT, IMPS, and cross-border payment system upgrades and integration.' },
      { title: 'Cybersecurity for Banks', desc: 'RBI-compliant cybersecurity frameworks, AI-SOC, VAPT, and incident response for financial institutions.' },
    ],
    outcomes: ['150+ banking institutions served', 'Zero compliance failures in 5 years', '< 2ms transaction response time', 'RBI audit-ready frameworks', '60% reduction in fraud losses'],
    faqs: [
      { q: 'Do you have experience with Finacle banking software?', a: 'Yes. TekAgility is one of India\'s top Finacle implementation and support partners with 20+ successful CBS migrations.' },
      { q: 'How do you ensure RBI compliance during transformation?', a: 'We embed RBI compliance checkpoints at every project phase, with a dedicated compliance team and automated regulatory reporting tools.' },
      { q: 'Can you serve both large banks and small co-operative banks?', a: 'Absolutely. Our delivery models are designed to scale — from co-operative banks with 5 branches to large PSBs with thousands of branches.' },
    ],
  },
  'cooperative-banks': {
    title: 'Co-operative Banks',
    tagline: 'Digital empowerment for community banking',
    color: '#7B2FBE',
    heroImg: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=600&fit=crop',
    overview: 'Co-operative banks form the backbone of India\'s community banking ecosystem. TekAgility specializes in delivering affordable, compliant, and modern technology solutions purpose-built for urban and rural co-operative banks — from CBS implementation to mobile banking.',
    solutions: [
      { title: 'CBS Implementation & Migration', desc: 'Full CBS implementation including data migration, staff training, and go-live support.' },
      { title: 'Mobile & Net Banking', desc: 'Branded mobile banking apps and net banking portals for member self-service.' },
      { title: 'NABARD & RBI Compliance', desc: 'Automated compliance reports for NABARD, RBI, and state co-operative department requirements.' },
      { title: 'Member Management Portal', desc: 'Digital member onboarding, KYC, loan application, and account management portal.' },
      { title: 'ATM & Payment Integration', desc: 'NFS, NPCI integration for ATM networks, UPI, and interbank payment connectivity.' },
      { title: 'Cybersecurity & Audit', desc: 'Affordable cybersecurity packages designed for co-operative bank budgets and risk profiles.' },
    ],
    outcomes: ['80+ co-operative banks served', 'Implementation in 8–12 weeks', 'NABARD compliant frameworks', '50% reduction in manual work', 'Affordable pricing models'],
    faqs: [
      { q: 'What CBS platforms do you implement for co-operative banks?', a: 'We work with Finacle, Apex, ABCBS, and other popular CBS platforms used by co-operative banks across Maharashtra, Gujarat, and other states.' },
      { q: 'How long does CBS implementation take?', a: 'A typical co-operative bank CBS implementation takes 8–12 weeks depending on branch count, data volume, and customization requirements.' },
    ],
  },
}

const defaultIndustry = {
  title: 'Industry Solutions', tagline: 'Specialized solutions for your sector', color: '#00D4FF',
  heroImg: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=600&fit=crop',
  overview: 'TekAgility Systems delivers deep domain expertise and purpose-built technology solutions for this industry.',
  solutions: [], outcomes: [], faqs: [],
}

export default function IndustryDetailPage() {
  const { slug } = useParams()
  const industry = industryData[slug] || { ...defaultIndustry, title: slug?.replace(/-/g, ' ') }

  return (
    <>
      <Helmet>
        <title>{industry.title} Solutions | TekAgility Systems</title>
        <meta name="description" content={`${industry.tagline} — ${industry.overview?.slice(0, 150)}`} />
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden pt-20" style={{ background: '#050510' }}>
        <div className="absolute inset-0">
          <img src={industry.heroImg} alt={industry.title} className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #050510 40%, rgba(5,5,16,0.6) 100%)' }} />
          <GridGlowBackground backgroundColor="transparent" glowColors={[industry.color, '#4A00E0']} glowCount={6}><div/></GridGlowBackground>
        </div>
        <div className="relative z-10 container-tek px-6 lg:px-12 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 mb-4 text-sm text-white/40">
              <Link to="/industries" className="hover:text-white transition-colors">Industries</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span style={{ color: industry.color }}>{industry.title}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">{industry.tagline}</h1>
            <p className="text-white/55 text-lg max-w-2xl leading-relaxed mb-8">{industry.overview}</p>
            <Link to="/contact" className="btn-primary">Speak to an Expert <ArrowRight className="w-4 h-4" /></Link>
          </motion.div>
        </div>
      </section>

      {/* Solutions */}
      {industry.solutions.length > 0 && (
        <section className="section-pad" style={{ background: '#07071A' }}>
          <div className="container-tek px-6 lg:px-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Solutions for {industry.title}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industry.solutions.map((s, i) => (
                <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="card-tek">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-4" style={{ background: `${industry.color}12`, border: `1px solid ${industry.color}22` }}>
                    <span className="font-display text-[10px] font-bold" style={{ color: industry.color }}>0{i + 1}</span>
                  </div>
                  <h3 className="text-white font-bold mb-2 text-sm">{s.title}</h3>
                  <p className="text-white/45 text-xs leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Outcomes + CTA */}
      {industry.outcomes.length > 0 && (
        <section className="section-pad" style={{ background: '#050510' }}>
          <div className="container-tek px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl font-bold text-white mb-8">Proven Outcomes</h2>
                <div className="space-y-4">
                  {industry.outcomes.map((o) => (
                    <div key={o} className="flex items-center gap-3 glass rounded-xl px-5 py-4">
                      <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: industry.color }} />
                      <span className="text-white/80 text-sm">{o}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="glass-strong rounded-2xl p-8">
                <h3 className="text-white font-bold text-xl mb-4">Talk to an Industry Expert</h3>
                <p className="text-white/50 text-sm mb-6 leading-relaxed">Get a free consultation with our {industry.title} specialists and receive a custom technology roadmap.</p>
                <div className="space-y-3">
                  <Link to="/contact" className="btn-primary w-full justify-center">Book Consultation</Link>
                  <Link to="/assessments/cybersecurity" className="btn-ghost w-full justify-center">Free Assessment</Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {industry.faqs.length > 0 && (
        <section className="section-pad" style={{ background: '#07071A' }}>
          <div className="container-tek px-6 lg:px-12 max-w-3xl">
            <div className="tag-tek mb-4 w-fit">FAQs</div>
            <h2 className="text-3xl font-bold text-white mb-10">Common Questions</h2>
            <div className="space-y-4">
              {industry.faqs.map((faq, i) => (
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
