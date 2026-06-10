import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Home } from 'lucide-react'
import GridGlowBackground from '../components/ui/GridGlowBackground.jsx'

export default function NotFoundPage() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: '#050510' }}>
      <div className="absolute inset-0"><GridGlowBackground backgroundColor="transparent" glowColors={['#00D4FF', '#7B2FBE', '#4A00E0']} glowCount={6}><div /></GridGlowBackground></div>
      <div className="relative z-10 text-center px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="font-display text-[10rem] font-black leading-none gradient-text mb-4 opacity-20">404</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Page Not Found</h1>
          <p className="text-white/50 text-lg mb-10 max-w-md mx-auto">The page you're looking for doesn't exist or has been moved.</p>
          <div className="flex gap-4 justify-center">
            <Link to="/" className="btn-primary"><Home className="w-4 h-4" /> Go Home</Link>
            <Link to="/contact" className="btn-ghost"><ArrowLeft className="w-4 h-4" /> Contact Us</Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
