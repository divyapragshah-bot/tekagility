import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Target, Eye, Heart, ArrowRight } from 'lucide-react'
import GridGlowBackground from '../components/ui/GridGlowBackground.jsx'
import LeadershipSection from '../features/home/LeadershipSection.jsx'

const values = [
  { icon: Target, title: 'Mission', color: '#00D4FF', text: 'Empowering Businesses. Enabling Intelligence. Driving Growth. We partner with enterprises to accelerate their digital journey through cutting-edge AI, security, and cloud solutions.' },
  { icon: Eye, title: 'Vision', color: '#7B2FBE', text: 'To become a globally trusted innovation-driven technology partner empowering intelligent digital transformation worldwide — setting the standard for AI-first consulting.' },
  { icon: Heart, title: 'Values', color: '#00FF88', text: 'Integrity, Innovation, Impact. We believe technology should serve humanity — responsibly, securely, and with measurable outcomes that transform businesses and communities.' },
]

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About TekAgility Systems | AI-First Technology Partner</title>
        <meta name="description" content="Learn about TekAgility Systems — our mission, vision, leadership, and why we are India's leading AI-first IT consulting and digital transformation company." />
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden pt-20" style={{ background: '#050510' }}>
        <div className="absolute inset-0"><GridGlowBackground backgroundColor="transparent" glowColors={['#00D4FF','#7B2FBE']} glowCount={8}><div/></GridGlowBackground></div>
        <div className="relative z-10 container-tek px-6 lg:px-12 py-24">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="tag-tek mb-6 w-fit">About TekAgility</div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Empowering the <span className="gradient-text">Intelligent</span><br/>Enterprise
            </h1>
            <p className="text-white/55 text-xl max-w-2xl leading-relaxed mb-8">
              Founded by technology veterans with 25+ years of combined experience, TekAgility Systems is an AI-first IT consulting firm dedicated to transforming enterprises across India and beyond.
            </p>
            <Link to="/contact" className="btn-primary">Start Your Journey <ArrowRight className="w-4 h-4" /></Link>
          </motion.div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section-pad" style={{ background: '#07071A' }}>
        <div className="container-tek px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="card-tek">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${v.color}12`, border: `1px solid ${v.color}22` }}>
                  <v.icon className="w-5 h-5" style={{ color: v.color }} />
                </div>
                <h3 className="font-display text-sm tracking-widest uppercase mb-3" style={{ color: v.color }}>{v.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-pad" style={{ background: '#050510' }}>
        <div className="container-tek px-6 lg:px-12 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="tag-tek mb-6 w-fit">Our Story</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              Built by <span className="gradient-text">Practitioners</span>, for Enterprises
            </h2>
            <div className="space-y-5 text-white/60 text-lg leading-relaxed">
              <p>TekAgility Systems was born from a simple conviction: technology transformation must be intelligent, secure, and outcome-driven — not just a buzzword exercise.</p>
              <p>Our founders, Pragnesh Shah and Satish Kumar, spent decades inside some of India's largest banking and financial institutions. They witnessed firsthand the gap between technology promise and enterprise reality — and decided to bridge it.</p>
              <p>Today, TekAgility serves 200+ enterprises across BFSI, healthcare, manufacturing, and government sectors — delivering AI solutions, cybersecurity frameworks, cloud architectures, and compliance programs that create lasting competitive advantage.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Leadership */}
      <LeadershipSection />
    </>
  )
}
