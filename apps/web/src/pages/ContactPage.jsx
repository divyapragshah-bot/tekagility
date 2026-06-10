import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle, Loader } from 'lucide-react'
import GridGlowBackground from '../components/ui/GridGlowBackground.jsx'

const services = ['Digital Transformation', 'Cloud Solutions', 'Cybersecurity', 'AI Solutions', 'GRC & Compliance', 'DPDP Compliance', 'Quantum Consulting', 'IT Consulting', 'Other']

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', service: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) setStatus('success')
      else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <Helmet>
        <title>Contact TekAgility Systems | Book a Free Consultation</title>
        <meta name="description" content="Contact TekAgility Systems for AI, cybersecurity, cloud, and digital transformation consulting. Book a free assessment or consultation today." />
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden pt-20" style={{ background: '#050510' }}>
        <div className="absolute inset-0"><GridGlowBackground backgroundColor="transparent" glowColors={['#00D4FF','#7B2FBE']} glowCount={6}><div/></GridGlowBackground></div>
        <div className="relative z-10 container-tek px-6 lg:px-12 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="tag-tek mb-6 mx-auto w-fit">Contact Us</div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-5 leading-tight">
              Start Your <span className="gradient-text">Transformation</span>
            </h1>
            <p className="text-white/55 text-lg max-w-xl mx-auto">
              Talk to our experts. Get a tailored roadmap for your enterprise.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-pad" style={{ background: '#07071A' }}>
        <div className="container-tek px-6 lg:px-12">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>
                {[
                  { icon: Mail, label: 'Email', value: 'info@tekagility.com', href: 'mailto:info@tekagility.com', color: '#00D4FF' },
                  { icon: Phone, label: 'Phone', value: '+91 9427375267', href: 'tel:+919427375267', color: '#1c0d29' },
                  { icon: MapPin, label: 'Address', value: 'Ahmedabad ,Gujarat, India', color: '#00FF88' },
                ].map(({ icon: Icon, label, value, href, color }) => (
                  <div key={label} className="flex gap-4 card-tek mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}12`, border: `1px solid ${color}22` }}>
                      <Icon className="w-4 h-4" style={{ color }} />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs mb-0.5">{label}</div>
                      {href ? (
                        <a href={href} className="text-white text-sm font-medium hover:text-[#00D4FF] transition-colors">{value}</a>
                      ) : (
                        <div className="text-white text-sm font-medium">{value}</div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Quick assessments */}
                <div className="glass-strong rounded-xl p-6 mt-8">
                  <h3 className="text-white font-bold mb-4 text-sm">Free Assessments</h3>
                  {[
                    { label: 'Cybersecurity Assessment', href: '/assessments/cybersecurity' },
                    { label: 'AI Readiness Assessment', href: '/assessments/ai' },
                    { label: 'Cloud Readiness Assessment', href: '/assessments/cloud' },
                    { label: 'DPDP Readiness Assessment', href: '/assessments/dpdp' },
                    { label: 'Digital Transformation Assessment', href: '/assessments/digital-transformation' },
                  ].map(link => (
                    <a key={link.href} href={link.href} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0 text-sm text-white/50 hover:text-[#00D4FF] transition-colors group">
                      {link.label}
                      <span className="text-white/20 group-hover:text-[#00D4FF] transition-colors">→</span>
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div className="lg:col-span-3" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="glass-strong rounded-2xl p-8">
                {status === 'success' ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-[#00FF88] mx-auto mb-4" />
                    <h3 className="text-white text-2xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-white/50">Our team will contact you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      {[
                        { name: 'name', label: 'Full Name', placeholder: 'Pragnesh Shah', type: 'text' },
                        { name: 'email', label: 'Work Email', placeholder: 'pragnesh@company.com', type: 'email' },
                        { name: 'company', label: 'Company', placeholder: 'Apex Bank Ltd', type: 'text' },
                        { name: 'phone', label: 'Phone', placeholder: '+91 98765 43210', type: 'tel' },
                      ].map(f => (
                        <div key={f.name}>
                          <label className="block text-xs font-mono text-white/40 mb-2 tracking-wider uppercase">{f.label}</label>
                          <input
                            type={f.type} name={f.name} value={form[f.name]} onChange={handleChange}
                            placeholder={f.placeholder} required
                            className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 outline-none transition-all"
                            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                            onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.4)'}
                            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-white/40 mb-2 tracking-wider uppercase">Service Interest</label>
                      <select name="service" value={form.service} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <option value="" style={{ background: '#07071A' }}>Select a service...</option>
                        {services.map(s => <option key={s} value={s} style={{ background: '#07071A' }}>{s}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-white/40 mb-2 tracking-wider uppercase">Message</label>
                      <textarea name="message" value={form.message} onChange={handleChange}
                        placeholder="Tell us about your project, challenges, and goals..." rows={5} required
                        className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 outline-none resize-none transition-all"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                        onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.4)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                      />
                    </div>

                    {status === 'error' && <p className="text-red-400 text-sm">Something went wrong. Please try again or email us directly.</p>}

                    <button type="submit" disabled={status === 'loading'}
                      className="btn-primary w-full justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed">
                      {status === 'loading' ? <><Loader className="w-4 h-4 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Send Message</>}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
