import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  { name: 'Rajesh Mehta', role: 'CTO, Apex Co-operative Bank', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    text: 'TekAgility transformed our core banking infrastructure with zero downtime. Their BFSI expertise is unmatched — the AI-powered fraud detection alone saved us crores in the first year.', stars: 5, color: '#00D4FF' },
  { name: 'Priya Sharma', role: 'CISO, National Finance Corp', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
    text: 'Their cybersecurity team implemented Zero Trust architecture across our 50+ branches. DPDP compliance was seamless. TekAgility is our long-term security partner.', stars: 5, color: '#00FF88' },
  { name: 'Amit Patel', role: 'VP Digital, HealthFirst Hospital', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    text: 'The AI patient management system TekAgility built reduced appointment scheduling time by 70%. Their team understands healthcare compliance deeply.', stars: 5, color: '#7B2FBE' },
  { name: 'Sunita Rao', role: 'Director IT, State Manufacturing Ltd', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
    text: 'Cloud migration of our entire ERP to AWS with TekAgility was executed flawlessly. 40% cost reduction and 3x performance improvement. Outstanding delivery.', stars: 5, color: '#FFD700' },
]

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!inView) return
    const t = setInterval(() => setActive(a => (a + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [inView])

  const t = testimonials[active]

  return (
    <section ref={ref} className="relative section-pad overflow-hidden" style={{ background: '#050510' }}>
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      <div className="container-tek px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16">
          <div className="tag-tek mb-5 mx-auto w-fit">Client Stories</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">What Our <span className="gradient-text">Clients Say</span></h2>
        </motion.div>

        {/* Featured testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-strong rounded-2xl p-10 relative overflow-hidden"
            >
              <div className="absolute top-6 right-8 opacity-10">
                <Quote className="w-20 h-20" style={{ color: t.color }} />
              </div>
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" style={{ color: '#FFD700' }} />
                ))}
              </div>
              <p className="text-white/80 text-xl leading-relaxed mb-8 font-light">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-4">
                <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover"
                  style={{ border: `2px solid ${t.color}40` }}
                  onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=0D0D1A&color=00D4FF&size=48` }}
                />
                <div>
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-sm" style={{ color: t.color }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)}
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{ background: i === active ? '#00D4FF' : 'rgba(255,255,255,0.15)', width: i === active ? 24 : 8 }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
