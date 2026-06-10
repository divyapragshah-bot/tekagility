import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Database, Brain, Zap, TrendingUp, ArrowRight } from 'lucide-react'

const steps = [
  { icon: Database, label: 'Data', sub: 'Ingestion & Processing', color: '#00D4FF', desc: 'Unified data pipelines across structured and unstructured sources' },
  { icon: Brain, label: 'Intelligence', sub: 'AI / ML Engine', color: '#7B2FBE', desc: 'Advanced ML models, LLMs and neural networks at enterprise scale' },
  { icon: Zap, label: 'Automation', sub: 'Workflow Engine', color: '#00F5FF', desc: 'Intelligent process automation reducing manual overhead by 80%' },
  { icon: TrendingUp, label: 'Growth', sub: 'Business Outcomes', color: '#00FF88', desc: 'Measurable ROI, faster decisions, and competitive advantage' },
]

function FlowConnector({ active }) {
  return (
    <div className="hidden lg:flex items-center flex-1 relative mx-2">
      <div className="w-full h-px bg-white/8 relative overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 h-full"
          style={{ background: 'linear-gradient(90deg, transparent, #00D4FF, transparent)' }}
          animate={active ? { x: ['-100%', '200%'] } : {}}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'linear', repeatDelay: 0.5 }}
        />
      </div>
      <ArrowRight className="w-4 h-4 text-white/20 absolute right-0 -translate-y-0.5" />
    </div>
  )
}

export default function IntelligenceEngine() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative section-pad overflow-hidden" style={{ background: '#07071A' }}>
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#00D4FF]/30 to-transparent" />

      <div className="container-tek px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="tag-tek mb-5 mx-auto w-fit">AI Intelligence Engine</div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
            From <span className="gradient-text">Data</span> to{' '}
            <span className="gradient-text">Growth</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            Our proprietary AI intelligence architecture transforms raw data into actionable business intelligence — automatically, securely, at scale.
          </p>
        </motion.div>

        {/* Flow Steps */}
        <div className="flex flex-col lg:flex-row items-stretch gap-4 lg:gap-0 mb-20">
          {steps.map((step, i) => (
            <div key={step.label} className="flex lg:flex-row items-center flex-1">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.18, duration: 0.7 }}
                className="flex-1 card-tek group cursor-default text-center relative overflow-hidden"
                style={{ borderColor: `${step.color}20` }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at 50% 50%, ${step.color}08 0%, transparent 70%)` }} />

                {/* Step number */}
                <div className="absolute top-4 right-4 font-display text-[10px] tracking-widest text-white/15">0{i + 1}</div>

                {/* Icon */}
                <div className="relative w-14 h-14 mx-auto mb-5 rounded-xl flex items-center justify-center"
                  style={{ background: `${step.color}12`, border: `1px solid ${step.color}25` }}>
                  <step.icon className="w-6 h-6" style={{ color: step.color }} />
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ boxShadow: `0 0 20px ${step.color}40` }} />
                </div>

                <div className="font-display text-sm font-bold tracking-wider mb-1" style={{ color: step.color }}>
                  {step.label}
                </div>
                <div className="text-white/70 font-semibold text-sm mb-3">{step.sub}</div>
                <p className="text-white/40 text-xs leading-relaxed">{step.desc}</p>

                {/* Bottom bar */}
                <div className="mt-5 h-0.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${step.color}, transparent)` }}
                    initial={{ width: '0%' }}
                    animate={inView ? { width: '100%' } : {}}
                    transition={{ delay: i * 0.18 + 0.4, duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>

              {/* Connector */}
              {i < steps.length - 1 && <FlowConnector active={inView} />}
            </div>
          ))}
        </div>

        {/* Bottom metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '10x', label: 'Faster Insights', color: '#00D4FF' },
            { value: '80%', label: 'Cost Reduction', color: '#7B2FBE' },
            { value: '99.9%', label: 'Data Accuracy', color: '#00F5FF' },
            { value: '3x', label: 'Revenue Growth', color: '#00FF88' },
          ].map((m) => (
            <div key={m.label} className="glass-blue rounded-xl p-6 text-center cyber-clip-sm">
              <div className="font-display text-3xl font-black mb-2" style={{ color: m.color }}>{m.value}</div>
              <div className="text-white/45 text-sm">{m.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
