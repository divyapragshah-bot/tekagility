import { useRef, useEffect, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Play, ChevronDown, Shield, Brain, Cloud, Cpu } from 'lucide-react'
import GridGlowBackground from '../../components/ui/GridGlowBackground.jsx'
import ParticleField from '../../components/3d/ParticleField.jsx'

const NeuralOrb = lazy(() => import('../../components/3d/NeuralOrb.jsx'))

const floatIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.18, duration: 0.9, ease: [0.22, 1, 0.36, 1] }
  })
}

const stats = [
  { value: '25+', label: 'Years Experience', icon: Shield },
  { value: '200+', label: 'Clients Served', icon: Brain },
  { value: '50+', label: 'Certifications', icon: Cpu },
  { value: '99.9%', label: 'Uptime SLA', icon: Cloud },
]

export default function HeroSection() {
  const scanRef = useRef(null)

  useEffect(() => {
    const el = scanRef.current
    if (!el) return
    let pos = -100
    const tick = () => {
      pos += 0.4
      if (pos > 110) pos = -5
      el.style.top = pos + '%'
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden" style={{ background: '#050510' }}>
      {/* Grid + glow canvas bg */}
      <div className="absolute inset-0 z-0">
        <GridGlowBackground
          backgroundColor="transparent"
          gridColor="rgba(0,212,255,0.04)"
          glowColors={['#00D4FF', '#7B2FBE', '#4A00E0', '#00F5FF']}
          glowCount={14}
          gridSize={50}
        >
          <div />
        </GridGlowBackground>
      </div>

      {/* Particle network */}
      <div className="absolute inset-0 z-1">
        <ParticleField count={60} color="#00D4FF" />
      </div>

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 z-2 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,212,255,0.06) 0%, rgba(123,47,190,0.04) 40%, transparent 75%)' }} />

      {/* Scan line */}
      <div ref={scanRef} className="absolute left-0 right-0 h-px pointer-events-none z-3"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(0,212,255,0.5) 30%, rgba(0,212,255,0.8) 50%, rgba(0,212,255,0.5) 70%, transparent 100%)', top: '0%' }} />

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center pt-20">
        <div className="container-tek px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[85vh]">

            {/* Left – Text */}
            <div className="text-left">
              {/* Badge */}
              <motion.div variants={floatIn} initial="hidden" animate="visible" custom={0}>
                <div className="tag-tek mb-7 w-fit">
                  <span className="w-2 h-2 rounded-full bg-[#00FF88] animate-pulse flex-shrink-0" />
                  AI-First Technology Partner · Est. 2024
                </div>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={floatIn} initial="hidden" animate="visible" custom={1}
                className="text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight mb-6"
              >
                <span className="text-white">Building the </span>
                <span className="gradient-text text-glow-blue">Future</span>
                <br />
                <span className="text-white">with </span>
                <span className="gradient-text">Intelligent</span>
                <br />
                <span className="text-white">Solutions</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                variants={floatIn} initial="hidden" animate="visible" custom={2}
                className="text-white/55 text-lg leading-relaxed mb-10 max-w-lg"
              >
                AI, Cybersecurity, Cloud, Digital Transformation and Quantum Consulting for Future-Ready Enterprises across India and beyond.
              </motion.p>

              {/* CTAs */}
              <motion.div
                variants={floatIn} initial="hidden" animate="visible" custom={3}
                className="flex flex-wrap gap-4 mb-14"
              >
                <Link to="/services" className="btn-primary gap-2">
                  Explore Services <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/contact" className="btn-ghost gap-2">
                  <Play className="w-4 h-4" /> Book Consultation
                </Link>
              </motion.div>

              {/* Stats row */}
              <motion.div
                variants={floatIn} initial="hidden" animate="visible" custom={4}
                className="grid grid-cols-2 md:grid-cols-4 gap-5"
              >
                {stats.map(({ value, label, icon: Icon }) => (
                  <div key={label} className="glass-blue rounded-xl p-4 cyber-clip-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-3.5 h-3.5 text-[#00D4FF]" />
                    </div>
                    <div className="font-display text-xl font-bold text-white mb-0.5">{value}</div>
                    <div className="text-xs text-white/40 leading-tight">{label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right – 3D Orb */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center relative"
            >
              {/* Outer glow rings */}
              <div className="absolute w-96 h-96 rounded-full border border-[#00D4FF]/8 animate-pulse-slow" />
              <div className="absolute w-80 h-80 rounded-full border border-[#7B2FBE]/10" style={{ animation: 'pulseRing 4s ease-out infinite 1s' }} />
              <div className="absolute w-64 h-64 rounded-full border border-[#00D4FF]/12 animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

              {/* Orb glow backdrop */}
              <div className="absolute w-72 h-72 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.15) 0%, rgba(123,47,190,0.1) 40%, transparent 75%)', filter: 'blur(30px)' }} />

              <Suspense fallback={
                <div className="w-[420px] h-[420px] flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full border-2 border-[#00D4FF]/30 animate-spin border-t-[#00D4FF]" />
                </div>
              }>
                <NeuralOrb size={460} />
              </Suspense>

              {/* Floating data cards */}
              {[
                { icon: Brain, text: 'AI Intelligence', sub: 'Neural Engine', pos: '-left-4 top-1/4' },
                { icon: Shield, text: 'Zero Trust', sub: 'Security Layer', pos: '-right-4 top-1/3' },
                { icon: Cloud, text: 'Cloud Native', sub: 'Multi-Cloud', pos: 'left-8 bottom-1/4' },
              ].map(({ icon: Icon, text, sub, pos }) => (
                <motion.div
                  key={text}
                  className={`absolute ${pos} glass-blue rounded-xl p-3 min-w-[130px]`}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-3.5 h-3.5 text-[#00D4FF]" />
                    <span className="text-xs font-semibold text-white">{text}</span>
                  </div>
                  <div className="text-[10px] text-white/40">{sub}</div>
                  <div className="mt-2 h-1 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-[#00D4FF] to-[#7B2FBE] animate-shimmer"
                      style={{ width: '75%', backgroundSize: '200% 100%' }} />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10 }} className="text-white/30 tracking-[0.3em] uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 text-[#00D4FF]/50 animate-bounce" />
        </motion.div>
      </div>
    </section>
  )
}
