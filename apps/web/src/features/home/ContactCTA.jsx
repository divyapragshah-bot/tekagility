import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Terminal, ArrowRight, Shield, Brain, Zap, Phone, Mail } from 'lucide-react'
import GridGlowBackground from '../../components/ui/GridGlowBackground.jsx'

const quickLinks = [
  { icon: Shield, label: 'Free Cybersecurity Assessment', href: '/assessments/cybersecurity', color: '#00FF88' },
  { icon: Brain, label: 'AI Readiness Assessment', href: '/assessments/ai', color: '#00D4FF' },
  { icon: Zap, label: 'Cloud Readiness Assessment', href: '/assessments/cloud', color: '#7B2FBE' },
]

export default function ContactCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative section-pad overflow-hidden" style={{ background: '#07071A' }}>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,212,255,0.06) 0%, rgba(123,47,190,0.04) 40%, transparent 70%)' }} />

      <div className="container-tek px-6 lg:px-12">
        <div className="relative rounded-3xl overflow-hidden" style={{ border: '1px solid rgba(0,212,255,0.12)' }}>
          {/* Grid bg */}
          <div className="absolute inset-0">
            <GridGlowBackground
              backgroundColor="rgba(5,5,16,0.97)"
              gridColor="rgba(0,212,255,0.04)"
              glowColors={['#00D4FF', '#7B2FBE', '#4A00E0']}
              glowCount={8}
              gridSize={50}
            >
              <div />
            </GridGlowBackground>
          </div>

          <div className="relative z-10 p-10 md:p-16">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left */}
              <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-[#00D4FF]/15 border border-[#00D4FF]/25 flex items-center justify-center">
                    <Terminal className="w-4 h-4 text-[#00D4FF]" />
                  </div>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }} className="text-[#00D4FF] tracking-widest uppercase">Command Center</div>
                </div>

                <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
                  Ready to <span className="gradient-text">Transform</span>?
                </h2>
                <p className="text-white/50 text-lg leading-relaxed mb-8">
                  Connect with our experts for a free consultation. We'll analyze your technology landscape and craft a tailored roadmap for intelligent transformation.
                </p>

                {/* Contact options */}
                <div className="space-y-3 mb-8">
                  <a href="mailto:info@tekagility.com"
                    className="flex items-center gap-4 p-4 glass rounded-xl group hover:border-[#00D4FF]/25 transition-all">
                    <div className="w-10 h-10 rounded-lg bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center">
                      <Mail className="w-4 h-4 text-[#00D4FF]" />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs mb-0.5">Email Us</div>
                      <div className="text-white text-sm font-medium group-hover:text-[#00D4FF] transition-colors">info@tekagility.com</div>
                    </div>
                  </a>
                  <a href="tel:+919427375267"
                    className="flex items-center gap-4 p-4 glass rounded-xl group hover:border-[#7B2FBE]/25 transition-all">
                    <div className="w-10 h-10 rounded-lg bg-[#7B2FBE]/10 border border-[#7B2FBE]/20 flex items-center justify-center">
                      <Phone className="w-4 h-4 text-[#7B2FBE]" />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs mb-0.5">Call Us</div>
                      <div className="text-white text-sm font-medium group-hover:text-[#7B2FBE] transition-colors">+91 99999 99999</div>
                    </div>
                  </a>
                </div>

                <div className="flex gap-4">
                  <Link to="/contact" className="btn-primary">Book Consultation <ArrowRight className="w-4 h-4" /></Link>
                  <Link to="/about" className="btn-ghost">Learn More</Link>
                </div>
              </motion.div>

              {/* Right - Quick assessments */}
              <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
                <div className="text-white/50 text-xs tracking-widest uppercase font-mono mb-5">Free Assessments</div>
                <div className="space-y-4 mb-8">
                  {quickLinks.map((q, i) => (
                    <motion.div key={q.label} initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.1 }}>
                      <Link to={q.href} className="flex items-center gap-4 p-5 glass rounded-xl group hover:border-opacity-30 transition-all"
                        style={{ '--hover-color': q.color }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = `${q.color}25`}
                        onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}
                      >
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: `${q.color}12`, border: `1px solid ${q.color}22` }}>
                          <q.icon className="w-4 h-4" style={{ color: q.color }} />
                        </div>
                        <div className="flex-1">
                          <div className="text-white text-sm font-medium group-hover:text-white transition-colors">{q.label}</div>
                          <div className="text-white/35 text-xs mt-0.5">Free · 5 minutes · Instant results</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-white/25 group-hover:text-white/60 transition-colors" />
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Trust badges */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'ISO 27001', sub: 'Certified' },
                    { label: 'SOC 2', sub: 'Compliant' },
                    { label: 'RBI', sub: 'Compliant' },
                  ].map(b => (
                    <div key={b.label} className="glass rounded-xl p-3 text-center">
                      <div className="font-display text-xs font-bold text-[#00D4FF]">{b.label}</div>
                      <div className="text-white/35 text-[10px] mt-0.5">{b.sub}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
