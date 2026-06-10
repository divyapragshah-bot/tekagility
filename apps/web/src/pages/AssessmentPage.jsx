import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Brain, Cloud, RefreshCw, ChevronRight, CheckCircle, Loader } from 'lucide-react'
import GridGlowBackground from '../components/ui/GridGlowBackground.jsx'

const assessments = {
  cybersecurity: {
    title: 'Cybersecurity Assessment', icon: Shield, color: '#00FF88',
    desc: 'Evaluate your current security posture against industry best practices and regulatory requirements.',
    questions: [
      { q: 'How many employees does your organization have?', opts: ['< 50', '50–200', '200–1000', '1000+'] },
      { q: 'Do you have a dedicated cybersecurity team?', opts: ['Yes, full team', 'Part-time/shared', 'Outsourced only', 'No'] },
      { q: 'When was your last security audit or VAPT?', opts: ['< 6 months', '6–12 months', '1–2 years', 'Never / Unknown'] },
      { q: 'Are you required to comply with any specific regulations?', opts: ['RBI/SEBI', 'ISO 27001', 'DPDP Act', 'Multiple / Others'] },
      { q: 'Do you have a documented incident response plan?', opts: ['Yes, tested', 'Yes, not tested', 'In progress', 'No'] },
    ],
  },
  ai: {
    title: 'AI Readiness Assessment', icon: Brain, color: '#00D4FF',
    desc: 'Discover how ready your organization is to adopt and scale AI solutions.',
    questions: [
      { q: 'How would you describe your current data maturity?', opts: ['Advanced — ML-ready', 'Intermediate — structured data', 'Basic — siloed data', 'Early — manual processes'] },
      { q: 'Do you currently use any AI/ML tools?', opts: ['Yes, extensively', 'Piloting a few', 'Evaluating options', 'No'] },
      { q: 'What is your primary AI interest?', opts: ['Revenue & Sales AI', 'Process Automation', 'Customer Experience', 'Risk & Fraud'] },
      { q: 'What is your AI investment timeline?', opts: ['Immediate (< 3 months)', 'Short (3–6 months)', 'Medium (6–12 months)', 'Long (12+ months)'] },
      { q: 'Do you have in-house data science talent?', opts: ['Yes, strong team', 'Limited capability', 'External support only', 'None'] },
    ],
  },
  cloud: {
    title: 'Cloud Readiness Assessment', icon: Cloud, color: '#7B2FBE',
    desc: 'Assess your cloud migration readiness and get a tailored cloud strategy recommendation.',
    questions: [
      { q: 'Where does your infrastructure currently reside?', opts: ['On-premise only', 'Hybrid (on-prem + cloud)', 'Mostly cloud', 'Multi-cloud'] },
      { q: 'What are your primary cloud drivers?', opts: ['Cost reduction', 'Scalability', 'Security/compliance', 'Speed of innovation'] },
      { q: 'What is your preferred cloud provider?', opts: ['AWS', 'Microsoft Azure', 'Google Cloud', 'No preference'] },
      { q: 'Do you have BFSI/regulatory cloud compliance requirements?', opts: ['Yes — RBI guidelines', 'Yes — SEBI/IRDA', 'Yes — HIPAA/other', 'No specific requirement'] },
      { q: 'What is your cloud migration budget range?', opts: ['< ₹10L', '₹10L–₹50L', '₹50L–₹2Cr', '₹2Cr+'] },
    ],
  },
  'digital-transformation': {
    title: 'Digital Transformation Assessment', icon: RefreshCw, color: '#FF6B35',
    desc: 'Gauge your digital transformation maturity and identify your highest-impact opportunities.',
    questions: [
      { q: 'How would you describe your current digital maturity?', opts: ['Leader — fully digital', 'Intermediate — partial digitization', 'Early — some digital initiatives', 'Laggard — mostly manual'] },
      { q: 'What is your biggest transformation challenge?', opts: ['Legacy technology debt', 'Lack of digital skills', 'Budget constraints', 'Change management'] },
      { q: 'Which area needs the most transformation?', opts: ['Customer experience', 'Internal operations', 'Data & analytics', 'Products & services'] },
      { q: 'Do you have a documented digital strategy?', opts: ['Yes, actively executed', 'Yes, not fully executed', 'In development', 'No'] },
      { q: 'What is your transformation timeline?', opts: ['Immediate', '6–12 months', '1–2 years', '2+ years'] },
    ],
  },
}

const defaultAssessment = {
  title: 'Readiness Assessment', icon: Shield, color: '#00D4FF', desc: 'Assess your readiness.',
  questions: [
    { q: 'What is your organization size?', opts: ['< 50', '50–200', '200–1000', '1000+'] },
    { q: 'What is your timeline?', opts: ['Immediate', '3–6 months', '6–12 months', '12+ months'] },
  ],
}

export default function AssessmentPage() {
  const { type } = useParams()
  const assessment = assessments[type] || { ...defaultAssessment, title: `${type?.replace(/-/g, ' ')} Assessment` }
  const Icon = assessment.icon

  const [step, setStep] = useState(0) // 0 = intro, 1..n = questions, n+1 = contact, n+2 = done
  const [answers, setAnswers] = useState({})
  const [contact, setContact] = useState({ name: '', email: '', company: '', phone: '' })
  const [status, setStatus] = useState('idle')

  const totalSteps = assessment.questions.length
  const isContact = step === totalSteps + 1
  const isDone = step === totalSteps + 2

  const selectAnswer = (qi, opt) => {
    setAnswers(a => ({ ...a, [qi]: opt }))
    setTimeout(() => setStep(s => s + 1), 400)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, answers, contact }),
      })
      setStatus('success')
      setStep(totalSteps + 2)
    } catch {
      setStatus('error')
    }
  }

  const currentQ = step >= 1 && step <= totalSteps ? assessment.questions[step - 1] : null
  const progress = step === 0 ? 0 : Math.round((step / (totalSteps + 1)) * 100)

  return (
    <>
      <Helmet>
        <title>{assessment.title} | TekAgility Systems</title>
        <meta name="description" content={`Free ${assessment.title} — ${assessment.desc}`} />
      </Helmet>

      <section className="relative min-h-screen flex items-center overflow-hidden pt-20" style={{ background: '#050510' }}>
        <div className="absolute inset-0">
          <GridGlowBackground backgroundColor="transparent" glowColors={[assessment.color, '#4A00E0']} glowCount={8}><div/></GridGlowBackground>
        </div>

        <div className="relative z-10 container-tek px-6 lg:px-12 py-20 w-full">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: `${assessment.color}15`, border: `1px solid ${assessment.color}25` }}>
                <Icon className="w-6 h-6" style={{ color: assessment.color }} />
              </div>
              <div className="tag-tek mb-4 mx-auto w-fit">Free Assessment</div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">{assessment.title}</h1>
              <p className="text-white/50 text-sm leading-relaxed">{assessment.desc}</p>
            </motion.div>

            {/* Progress bar */}
            {step > 0 && !isDone && (
              <div className="mb-8">
                <div className="flex justify-between text-xs text-white/30 mb-2 font-mono">
                  <span>Progress</span><span>{progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${assessment.color}, #7B2FBE)` }}
                    animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
                </div>
              </div>
            )}

            {/* Content card */}
            <AnimatePresence mode="wait">
              {/* Intro */}
              {step === 0 && (
                <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                  className="glass-strong rounded-2xl p-8 text-center">
                  <h2 className="text-xl font-bold text-white mb-3">Ready to start?</h2>
                  <p className="text-white/50 text-sm mb-8 leading-relaxed">
                    This assessment takes about 2 minutes. You'll receive a personalized report with actionable recommendations instantly.
                  </p>
                  <ul className="space-y-3 mb-8 text-left">
                    {['5 quick questions', 'Instant personalized report', 'Free expert consultation offer', 'No commitment required'].map(i => (
                      <li key={i} className="flex items-center gap-3 text-sm text-white/60">
                        <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: assessment.color }} /> {i}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => setStep(1)} className="btn-primary w-full justify-center">
                    Start Assessment <ChevronRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {/* Questions */}
              {currentQ && (
                <motion.div key={`q${step}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  className="glass-strong rounded-2xl p-8">
                  <div className="text-xs font-mono text-white/30 mb-4">Question {step} of {totalSteps}</div>
                  <h2 className="text-xl font-bold text-white mb-6">{currentQ.q}</h2>
                  <div className="space-y-3">
                    {currentQ.opts.map(opt => (
                      <button key={opt} onClick={() => selectAnswer(step - 1, opt)}
                        className={`w-full text-left px-5 py-4 rounded-xl text-sm transition-all border ${answers[step - 1] === opt
                          ? 'text-white' : 'text-white/60 border-white/8 hover:border-white/20 hover:text-white hover:bg-white/3'
                        }`}
                        style={answers[step - 1] === opt ? { background: `${assessment.color}15`, borderColor: `${assessment.color}40`, color: '#fff' } : {}}>
                        {opt}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Contact info */}
              {isContact && (
                <motion.div key="contact" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  className="glass-strong rounded-2xl p-8">
                  <h2 className="text-xl font-bold text-white mb-2">Get Your Free Report</h2>
                  <p className="text-white/45 text-sm mb-6">Enter your details to receive your personalized assessment report.</p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {[
                      { name: 'name', label: 'Full Name', placeholder: 'Your name', type: 'text' },
                      { name: 'email', label: 'Work Email', placeholder: 'you@company.com', type: 'email' },
                      { name: 'company', label: 'Company', placeholder: 'Company name', type: 'text' },
                      { name: 'phone', label: 'Phone', placeholder: '+91 XXXXX XXXXX', type: 'tel' },
                    ].map(f => (
                      <div key={f.name}>
                        <label className="block text-xs text-white/40 mb-1.5 font-mono tracking-wider uppercase">{f.label}</label>
                        <input type={f.type} required value={contact[f.name]}
                          onChange={e => setContact(c => ({ ...c, [f.name]: e.target.value }))}
                          placeholder={f.placeholder}
                          className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 outline-none"
                          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                          onFocus={e => e.target.style.borderColor = `${assessment.color}50`}
                          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                        />
                      </div>
                    ))}
                    {status === 'error' && <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>}
                    <button type="submit" disabled={status === 'loading'}
                      className="btn-primary w-full justify-center gap-3 mt-2">
                      {status === 'loading' ? <><Loader className="w-4 h-4 animate-spin" /> Processing...</> : 'Get My Free Report'}
                    </button>
                  </form>
                </motion.div>
              )}

              {/* Done */}
              {isDone && (
                <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  className="glass-strong rounded-2xl p-10 text-center">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4" style={{ color: '#00FF88' }} />
                  <h2 className="text-2xl font-bold text-white mb-3">Assessment Complete!</h2>
                  <p className="text-white/50 text-sm mb-6 leading-relaxed">
                    Thank you, {contact.name}! Your personalized report is being prepared and will be sent to <span className="text-[#00D4FF]">{contact.email}</span> within minutes. Our experts will contact you for a free consultation.
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs" style={{ background: '#00FF8815', border: '1px solid #00FF8825', color: '#00FF88' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00FF88] animate-pulse" />
                    Report sent to {contact.email}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  )
}
