import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle, XCircle, Info, X } from 'lucide-react'
import { useNotificationStore } from '../../store/index.js'

const icons = {
  success: { Icon: CheckCircle, color: '#00FF88' },
  error: { Icon: XCircle, color: '#FF4444' },
  info: { Icon: Info, color: '#00D4FF' },
}

function Toast({ notification }) {
  const { removeNotification } = useNotificationStore()
  const { Icon, color } = icons[notification.type] || icons.info

  return (
    <motion.div
      initial={{ opacity: 0, x: 60, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.95 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="relative flex items-start gap-3 p-4 rounded-xl min-w-[280px] max-w-sm shadow-2xl"
      style={{
        background: 'rgba(5,5,16,0.96)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${color}25`,
        boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 20px ${color}10`,
      }}
    >
      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}12`, border: `1px solid ${color}22` }}>
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <div className="flex-1 min-w-0">
        {notification.title && (
          <div className="text-white font-semibold text-sm mb-0.5">{notification.title}</div>
        )}
        <div className="text-white/60 text-xs leading-relaxed">{notification.message}</div>
      </div>
      <button
        onClick={() => removeNotification(notification.id)}
        className="text-white/25 hover:text-white/60 transition-colors flex-shrink-0"
      >
        <X className="w-3.5 h-3.5" />
      </button>
      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-xl overflow-hidden">
        <motion.div
          className="h-full rounded-b-xl"
          style={{ background: color }}
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{ duration: (notification.duration || 4000) / 1000, ease: 'linear' }}
        />
      </div>
    </motion.div>
  )
}

export default function NotificationContainer() {
  const { notifications } = useNotificationStore()
  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3">
      <AnimatePresence>
        {notifications.map((n) => <Toast key={n.id} notification={n} />)}
      </AnimatePresence>
    </div>
  )
}
