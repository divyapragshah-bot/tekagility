import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Linkedin, Twitter, ExternalLink } from 'lucide-react'

const leaders = [
  {
    name: 'Pragnesh Shah', role: 'Founder & CEO',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
    bio: '25+ years of technology leadership across BFSI, enterprise IT and AI-driven digital transformation. Visionary behind TekAgility\'s intelligent solutions framework.',
    expertise: ['AI Strategy', 'BFSI', 'Digital Transformation', 'Enterprise Architecture'],
    color: '#00D4FF', badge: 'Founder',
  },
  {
    name: 'Satish Kumar', role: 'Chief Technology Officer',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
    bio: 'Expert in cloud architecture, cybersecurity and AI systems. Former technology leader at top-tier financial institutions with deep expertise in scalable platforms.',
    expertise: ['Cloud Architecture', 'Cybersecurity', 'AI/ML', 'Fintech'],
    color: '#7B2FBE', badge: 'Technology',
  },
]

const advisors = [
  {
    name: 'Hitesh Samvedi', role: 'Strategic Advisor – BFSI',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face',
    bio: 'Veteran BFSI technology leader with extensive experience in core banking, regulatory compliance and fintech innovation across major Indian banks.',
    expertise: ['Core Banking', 'RBI Compliance', 'Fintech Strategy'],
    color: '#00FF88', badge: 'Advisor',
  },
  {
    name: 'Gaurang Gandhi', role: 'Strategic Advisor – Cybersecurity',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=face',
    bio: 'Cybersecurity expert specializing in quantum-safe architectures, threat intelligence and CISO advisory for Fortune 500 companies and government bodies.',
    expertise: ['Quantum Security', 'Threat Intel', 'GRC'],
    color: '#FFD700', badge: 'Advisor',
  },
]

function LeaderCard({ person, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.8 }}
      className="holo-card p-6 group relative overflow-hidden"
    >
      {/* Holographic shimmer */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{ background: `linear-gradient(135deg, ${person.color}04 0%, transparent 50%, ${person.color}04 100%)` }} />

      {/* Badge */}
      <div className="absolute top-4 right-4 px-2 py-0.5 rounded text-[9px] font-mono tracking-widest uppercase"
        style={{ background: `${person.color}15`, color: person.color, border: `1px solid ${person.color}25` }}>
        {person.badge}
      </div>

      {/* Avatar */}
      <div className="relative w-20 h-20 mb-5">
        <div className="absolute inset-0 rounded-2xl" style={{ background: `linear-gradient(135deg, ${person.color}40, transparent)` }} />
        <img src={person.img} alt={person.name}
          className="w-20 h-20 rounded-2xl object-cover relative z-10"
          style={{ border: `2px solid ${person.color}30` }}
          onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=0D0D1A&color=${person.color.slice(1)}&size=80` }}
        />
        {/* Online indicator */}
        <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#07071A] z-20"
          style={{ background: '#00FF88' }} />
      </div>

      <h3 className="text-white font-bold text-base mb-0.5">{person.name}</h3>
      <div className="text-sm mb-4 font-medium" style={{ color: person.color }}>{person.role}</div>
      <p className="text-white/45 text-xs leading-relaxed mb-5">{person.bio}</p>

      {/* Expertise tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {person.expertise.map(tag => (
          <span key={tag} className="px-2 py-0.5 rounded text-[9px]"
            style={{ background: `${person.color}10`, color: `${person.color}aa`, border: `1px solid ${person.color}18` }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Social links */}
      <div className="flex gap-3">
        {[Linkedin, Twitter].map((Icon, j) => (
          <a key={j} href="#"
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = `${person.color}40`; e.currentTarget.style.color = person.color }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '' }}
          >
            <Icon className="w-3.5 h-3.5 text-white/40" />
          </a>
        ))}
      </div>
    </motion.div>
  )
}

export default function LeadershipSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative section-pad overflow-hidden" style={{ background: '#07071A' }}>
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      <div className="container-tek px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="tag-tek mb-5 mx-auto w-fit">Leadership</div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
            Visionaries Behind <span className="gradient-text">TekAgility</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Decades of combined expertise in AI, cybersecurity, BFSI and enterprise technology.
          </p>
        </motion.div>

        {/* Core leaders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {leaders.map((l, i) => <LeaderCard key={l.name} person={l} index={i} />)}
        </div>

        {/* Advisors */}
        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mb-6"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-white/5" />
            <span className="text-white/30 text-xs tracking-widest uppercase font-mono">Advisory Board</span>
            <div className="h-px flex-1 bg-white/5" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {advisors.map((a, i) => <LeaderCard key={a.name} person={a} index={i + 2} />)}
        </div>
      </div>
    </section>
  )
}
