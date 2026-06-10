import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Mail, Phone, MapPin, Linkedin, Twitter, Youtube, ArrowUpRight, Shield } from 'lucide-react'

const footerLinks = {
  Services: [
    { label: 'Digital Transformation', href: '/services/digital-transformation' },
    { label: 'Cloud Solutions', href: '/services/cloud-solutions' },
    { label: 'Cybersecurity', href: '/services/cybersecurity' },
    { label: 'AI Solutions', href: '/services/ai-solutions' },
    { label: 'GRC & Compliance', href: '/services/grc' },
    { label: 'DPDP Compliance', href: '/services/dpdp-compliance' },
    { label: 'Quantum Consulting', href: '/services/quantum-consulting' },
  ],
  Industries: [
    { label: 'Banking & BFSI', href: '/industries/bfsi' },
    { label: 'Co-operative Banks', href: '/industries/cooperative-banks' },
    { label: 'Healthcare', href: '/industries/healthcare' },
    { label: 'Manufacturing', href: '/industries/manufacturing' },
    { label: 'Government', href: '/industries/government' },
    { label: 'Education', href: '/industries/education' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Leadership', href: '/about#leadership' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog & Insights', href: '/blog' },
    { label: 'Resources', href: '/resources' },
    { label: 'Contact Us', href: '/contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#020208]">
      <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />

      <div className="relative container-tek section-pad">
        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-strong rounded-2xl p-8 md:p-14 mb-20 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-tek-hero opacity-40 pointer-events-none" />
          <div className="tag-tek mb-5 mx-auto w-fit">
            <Shield className="w-3 h-3" /> Ready to Transform?
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Start Your <span className="gradient-text">Intelligence Journey</span>
          </h2>
          <p className="text-white/50 mb-8 max-w-xl mx-auto leading-relaxed">
            Book a free consultation with our experts and discover how TekAgility can accelerate your digital transformation.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-primary">Book Consultation</Link>
            <Link to="/assessments/cybersecurity" className="btn-ghost">Free Assessment</Link>
          </div>
        </motion.div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#00D4FF] to-[#7B2FBE] opacity-20" />
                <div className="absolute inset-0.5 rounded-lg bg-[#020208] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#00D4FF]" />
                </div>
                <div className="absolute inset-0 rounded-lg border border-[#00D4FF]/25" />
              </div>
              <div>
                <div className="font-display text-sm font-bold tracking-widest text-white">
                  TEK<span className="text-[#00D4FF]">AGILITY</span>
                </div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 9 }} className="tracking-[0.3em] text-white/40 uppercase">Systems</div>
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Empowering Businesses.<br/>Enabling Intelligence.<br/>Driving Growth.
            </p>
            <div className="space-y-3 text-sm text-white/40">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#00D4FF]/60" />
                <span>Ahmedabad,Gujarat, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0 text-[#00D4FF]/60" />
                <a href="mailto:info@tekagility.com" className="hover:text-white transition-colors">sales@tekagility.com</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 text-[#00D4FF]/60" />
                <a href="tel:+91 9427375267" className="hover:text-white transition-colors">+91 9427375267</a>
              </div>
            </div>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              {[Linkedin, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/40 hover:text-[#00D4FF] hover:border-[#00D4FF]/30 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Groups */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-[10px] tracking-widest uppercase text-[#00D4FF] mb-5">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className="text-sm text-white/40 hover:text-white transition-colors flex items-center gap-1.5 group">
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }} className="text-white/25 tracking-wide">
            © 2024 Shalibhadra All rights reserved.
          </p>
          <div className="flex gap-6" style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }}>
            {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map((t) => (
              <a key={t} href="#" className="text-white/25 hover:text-white/60 transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
