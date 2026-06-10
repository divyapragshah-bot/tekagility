import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Menu, X, Zap } from 'lucide-react'

const navItems = [
  {
    label: 'Services', href: '/services',
    children: [
      { label: 'Digital Transformation', href: '/services/digital-transformation' },
      { label: 'Cloud Solutions', href: '/services/cloud-solutions' },
      { label: 'Cybersecurity', href: '/services/cybersecurity' },
      { label: 'AI Solutions', href: '/services/ai-solutions' },
      { label: 'AI Powered SOC', href: '/services/ai-soc' },
      { label: 'GRC & Compliance', href: '/services/grc' },
      { label: 'DPDP Compliance', href: '/services/dpdp-compliance' },
      { label: 'Quantum Consulting', href: '/services/quantum-consulting' },
      { label: 'VAPT', href: '/services/vapt' },
      { label: 'SASE', href: '/services/sase' },
    ]
  },
  {
    label: 'Industries', href: '/industries',
    children: [
      { label: 'Banking & BFSI', href: '/industries/bfsi' },
      { label: 'Co-operative Banks', href: '/industries/cooperative-banks' },
      { label: 'NBFC', href: '/industries/nbfc' },
      { label: 'Healthcare', href: '/industries/healthcare' },
      { label: 'Manufacturing', href: '/industries/manufacturing' },
      { label: 'Government', href: '/industries/government' },
      { label: 'Education', href: '/industries/education' },
    ]
  },
  {
    label: 'AI Solutions', href: '/services/ai-solutions',
    children: [
      { label: 'AI Revenue Engine', href: '/services/ai-revenue-engine' },
      { label: 'AI Enterprise Email', href: '/services/ai-email-platform' },
      { label: 'AI ITSM', href: '/services/ai-itsm' },
      { label: 'AI Customer Helpdesk', href: '/services/ai-helpdesk' },
      { label: 'AI Product Engineering', href: '/services/ai-product-engineering' },
    ]
  },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false); setActiveDropdown(null) }, [location])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#050510]/90 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#00D4FF] to-[#7B2FBE] opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="absolute inset-0.5 rounded-lg bg-[#050510] flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#00D4FF]" />
              </div>
              <div className="absolute inset-0 rounded-lg border border-[#00D4FF]/30 group-hover:border-[#00D4FF]/60 transition-colors animate-border-glow" />
            </div>
            <div>
              <div className="font-display text-sm font-bold tracking-widest text-white">
                TEK<span className="text-[#00D4FF]">AGILITY</span>
              </div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 9 }} className="tracking-[0.3em] text-white/40 uppercase">
                Systems
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.href}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white/60 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3.5 h-3.5" />}
                </Link>
                <AnimatePresence>
                  {item.children && activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-0 mt-2 w-60 rounded-xl overflow-hidden"
                      style={{
                        background: 'rgba(5,5,16,0.97)',
                        backdropFilter: 'blur(24px)',
                        border: '1px solid rgba(0,212,255,0.14)',
                        boxShadow: '0 24px 60px rgba(0,0,0,0.6), 0 0 40px rgba(0,212,255,0.04)',
                      }}
                    >
                      <div className="p-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/55 hover:text-white hover:bg-white/5 transition-all group"
                          >
                            <span className="w-1 h-1 rounded-full bg-[#00D4FF]/40 group-hover:bg-[#00D4FF] transition-colors flex-shrink-0" />
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <Link to="/contact" className="text-sm font-medium text-white/55 hover:text-white transition-colors">
              Contact
            </Link>
            <Link to="/assessments/cybersecurity" className="btn-primary !py-2.5 !text-[10px]">
              Free Assessment
            </Link>
          </div>

          {/* Mobile */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-white/5 overflow-hidden"
            style={{ background: 'rgba(5,5,16,0.98)', backdropFilter: 'blur(20px)' }}
          >
            <div className="px-6 py-6 space-y-1 max-h-[75vh] overflow-y-auto">
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link to={item.href} className="block px-3 py-2.5 text-sm font-medium text-white/70 hover:text-white transition-colors rounded-lg">
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 mt-1 space-y-0.5 border-l border-white/5 pl-4">
                      {item.children.map((child) => (
                        <Link key={child.href} to={child.href} className="block py-1.5 text-xs text-white/40 hover:text-white/70 transition-colors">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 space-y-3">
                <Link to="/contact" className="block text-center text-sm text-white/60 py-2">Contact</Link>
                <Link to="/assessments/cybersecurity" className="btn-primary w-full text-center !py-3">Free Assessment</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
