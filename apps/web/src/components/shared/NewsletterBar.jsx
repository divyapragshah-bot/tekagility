import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, X, ArrowRight } from 'lucide-react'
import { newsletterAPI } from '../../services/api.js'

export default function NewsletterBar() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [dismissed, setDismissed] = useState(() =>
    sessionStorage.getItem('newsletter_dismissed') === 'true'
  )

  if (dismissed) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      await newsletterAPI.subscribe({ email })
      setStatus('success')
      setTimeout(() => setDismissed(true), 3000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const dismiss = () => {
    setDismissed(true)
    sessionStorage.setItem('newsletter_dismissed', 'true')
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ delay: 8, duration: 0.5 }}
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#1A1A35]"
        style={{ background: 'rgba(5,5,16,0.97)', backdropFilter: 'blur(20px)' }}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="w-7 h-7 rounded-lg bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center flex-shrink-0">
              <Mail className="w-3.5 h-3.5 text-[#00D4FF]" />
            </div>
            <div className="text-sm">
              <span className="text-white font-medium">Stay ahead of the curve. </span>
              <span className="text-white/45">AI, cybersecurity & cloud insights — weekly.</span>
            </div>
          </div>

          {status === 'success' ? (
            <div className="flex items-center gap-2 text-[#00FF88] text-sm">
              <span>✓</span> Subscribed! Thank you.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="px-3 py-2 rounded-lg text-sm text-white placeholder-white/30 outline-none w-52"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                onFocus={(e) => (e.target.style.borderColor = 'rgba(0,212,255,0.4)')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
              />
              <button type="submit" disabled={status === 'loading'}
                className="btn-primary !py-2 !text-[10px] !px-4 gap-1.5">
                {status === 'loading' ? 'Subscribing...' : <>Subscribe <ArrowRight className="w-3 h-3" /></>}
              </button>
            </form>
          )}

          {status === 'error' && (
            <span className="text-red-400 text-xs">Failed. Try again.</span>
          )}

          <button onClick={dismiss} className="text-white/25 hover:text-white/60 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
