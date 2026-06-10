import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Zap, Lock, Mail, AlertCircle } from 'lucide-react'
import { useAuthStore } from '../modules/auth/authStore.js'

export default function LoginPage() {
  const [email, setEmail] = useState('admin@tekagility.com')
  const [password, setPassword] = useState('Admin@123')
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await new Promise(r => setTimeout(r, 600))
      login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#080812] flex items-center justify-center p-6"
      style={{ backgroundImage: 'linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px)', backgroundSize: '40px 40px' }}>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#00D4FF]/15 to-[#7B2FBE]/15 border border-[#00D4FF]/30 flex items-center justify-center">
            <Zap className="w-6 h-6 text-[#00D4FF]" />
          </div>
          <div className="font-display text-base font-bold tracking-widest text-white mb-1">
            TEK<span className="text-[#00D4FF]">AGILITY</span>
          </div>
          <div className="text-white/30 text-xs font-mono tracking-widest">ADMIN PANEL</div>
        </div>

        {/* Card */}
        <div className="bg-[#0F0F24] border border-[#1A1A35] rounded-2xl p-7">
          <h1 className="text-white font-bold text-xl mb-1">Sign In</h1>
          <p className="text-white/35 text-sm mb-6">Access your admin dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-white/40 mb-1.5 font-mono tracking-wider uppercase">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  className="admin-input pl-10" placeholder="admin@tekagility.com" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-white/40 mb-1.5 font-mono tracking-wider uppercase">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                <input type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                  className="admin-input pl-10 pr-10" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPwd(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full admin-btn admin-btn-primary !py-2.5 !text-sm disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? (
                <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-[#00D4FF]/30 border-t-[#00D4FF] rounded-full animate-spin" />Signing in...</span>
              ) : 'Sign In'}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-5 p-3 rounded-lg bg-[#080812] border border-[#1A1A35]">
            <div className="text-[10px] text-white/25 font-mono mb-2">DEMO CREDENTIALS</div>
            <div className="space-y-1">
              {[
                { role: 'Super Admin', email: 'admin@tekagility.com', pwd: 'Admin@123' },
                { role: 'Marketing', email: 'marketing@tekagility.com', pwd: 'Marketing@123' },
              ].map(c => (
                <button key={c.role} onClick={() => { setEmail(c.email); setPassword(c.pwd) }}
                  className="w-full text-left text-[10px] text-white/30 hover:text-white/60 transition-colors py-0.5 font-mono">
                  {c.role}: {c.email}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
