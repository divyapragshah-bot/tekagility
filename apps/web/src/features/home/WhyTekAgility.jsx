import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Brain, TrendingUp, Award, Users, Lock, CheckCircle, Zap } from 'lucide-react'

const metrics = [
  { value: 25, suffix: '+', label: 'Years Leadership Experience', icon: Award, color: '#00D4FF' },
  { value: 200, suffix: '+', label: 'Enterprise Clients', icon: Users, color: '#7B2FBE' },
  { value: 99, suffix: '.9%', label: 'Uptime Guarantee', icon: Zap, color: '#00FF88' },
  { value: 50, suffix: '+', label: 'Certifications & Accreditations', icon: CheckCircle, color: '#FFD700' },
]

const differentiators = [
  { icon: Brain, title: 'AI-Driven Innovation', desc: 'Proprietary AI frameworks purpose-built for enterprise scale — not generic tools.', color: '#00D4FF' },
  { icon: Shield, title: 'Cybersecurity First', desc: 'Security embedded at every layer — from architecture design to runtime monitoring.', color: '#00FF88' },
  { icon: Lock, title: 'Compliance Focus', desc: 'Deep expertise in RBI, SEBI, DPDP, ISO 27001, SOC 2 and global privacy laws.', color: '#FFD700' },
  { icon: TrendingUp, title: 'BFSI Expertise', desc: '25+ years of banking and financial services domain knowledge unmatched in the market.', color: '#7B2FBE' },
  { icon: Zap, title: 'Scalable Delivery', desc: 'Elastic delivery models — from startups to Fortune 500 — without compromising quality.', color: '#E040FB' },
  { icon: Award, title: 'Proven Track Record', desc: 'Hundreds of successful transformations across banking, healthcare, manufacturing and government.', color: '#FF6B35' },
]

function CountUp({ target, suffix, active }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let start = 0
    const step = target / 60
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 20)
    return () => clearInterval(timer)
  }, [active, target])

  return <span>{count}{suffix}</span>
}

export default function WhyTekAgility() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative section-pad overflow-hidden" style={{ background: '#050510' }}>
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,212,255,0.04) 0%, transparent 70%)' }} />

      <div className="container-tek px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <div className="tag-tek mb-5 mx-auto w-fit">Why TekAgility</div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
            The <span className="gradient-text">Intelligent</span> Choice
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            We don't just implement technology — we engineer transformation with purpose-built intelligence.
          </p>
        </motion.div>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="glass-blue rounded-2xl p-8 text-center relative overflow-hidden group"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at 50% 50%, ${m.color}08 0%, transparent 70%)` }} />
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center"
                style={{ background: `${m.color}12`, border: `1px solid ${m.color}22` }}>
                <m.icon className="w-5 h-5" style={{ color: m.color }} />
              </div>
              <div className="font-display text-4xl font-black mb-2" style={{ color: m.color }}>
                <CountUp target={m.value} suffix={m.suffix} active={inView} />
              </div>
              <div className="text-white/50 text-sm leading-tight">{m.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Differentiators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
              className="flex gap-5 card-tek group"
            >
              <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center mt-0.5 transition-all duration-300 group-hover:scale-110"
                style={{ background: `${d.color}12`, border: `1px solid ${d.color}22` }}>
                <d.icon className="w-5 h-5" style={{ color: d.color }} />
              </div>
              <div>
                <h3 className="text-white font-bold mb-2 group-hover:text-white transition-colors">{d.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{d.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
