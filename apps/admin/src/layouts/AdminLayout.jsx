import { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Users, FileText, BarChart3, Settings, LogOut, Bell,
  Search, Menu, X, Mail, Image, FileSearch, Globe, ClipboardList,
  UserCheck, Megaphone, BookOpen, Shield, Zap, ChevronDown
} from 'lucide-react'
import { useAuthStore } from '../modules/auth/authStore.js'

const navGroups = [
  {
    label: 'Overview',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
      { icon: BarChart3, label: 'Analytics', href: '/analytics' },
    ]
  },
  {
    label: 'CRM & Leads',
    items: [
      { icon: UserCheck, label: 'Lead Management', href: '/leads' },
      { icon: ClipboardList, label: 'Contact Forms', href: '/contact-forms' },
    ]
  },
  {
    label: 'Content',
    items: [
      { icon: BookOpen, label: 'Blog Manager', href: '/blogs' },
      { icon: Image, label: 'Media Library', href: '/media-library' },
    ]
  },
  {
    label: 'Marketing',
    items: [
      { icon: Megaphone, label: 'Newsletter', href: '/newsletter' },
      { icon: FileSearch, label: 'SEO Manager', href: '/seo-manager' },
      { icon: Globe, label: 'GEO Manager', href: '/geo-manager' },
    ]
  },
  {
    label: 'Administration',
    items: [
      { icon: Users, label: 'Users', href: '/users' },
      { icon: Shield, label: 'Audit Logs', href: '/audit-logs' },
      { icon: Settings, label: 'Settings', href: '/settings' },
    ]
  },
]

function SidebarLink({ item, collapsed }) {
  const location = useLocation()
  const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/')
  return (
    <Link to={item.href}
      className={`sidebar-link ${isActive ? 'active' : ''}`}
      title={collapsed ? item.label : undefined}
    >
      <item.icon className="w-4 h-4 flex-shrink-0" />
      {!collapsed && <span className="truncate">{item.label}</span>}
    </Link>
  )
}

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-[#1A1A35] ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00D4FF]/20 to-[#7B2FBE]/20 border border-[#00D4FF]/30 flex items-center justify-center flex-shrink-0">
          <Zap className="w-4 h-4 text-[#00D4FF]" />
        </div>
        {!collapsed && (
          <div>
            <div className="font-display text-xs font-bold tracking-widest text-white">
              TEK<span className="text-[#00D4FF]">AGILITY</span>
            </div>
            <div className="text-[9px] text-white/30 tracking-widest font-mono">Admin Panel</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
        {navGroups.map(group => (
          <div key={group.label}>
            {!collapsed && (
              <div className="px-3 mb-2 text-[9px] font-mono tracking-widest text-white/20 uppercase">{group.label}</div>
            )}
            <div className="space-y-0.5">
              {group.items.map(item => <SidebarLink key={item.href} item={item} collapsed={collapsed} />)}
            </div>
          </div>
        ))}
      </nav>

      {/* User profile */}
      <div className={`border-t border-[#1A1A35] p-3 ${collapsed ? 'flex justify-center' : ''}`}>
        {!collapsed ? (
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00D4FF]/20 to-[#7B2FBE]/20 border border-[#00D4FF]/25 flex items-center justify-center flex-shrink-0">
              <span className="text-[10px] font-bold text-[#00D4FF]">{user?.avatar || user?.name?.[0]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-xs font-semibold truncate">{user?.name}</div>
              <div className="text-white/30 text-[10px] truncate capitalize">{user?.role?.replace('_', ' ')}</div>
            </div>
            <button onClick={handleLogout} className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors" title="Logout">
              <LogOut className="w-3.5 h-3.5 text-white/30 hover:text-red-400" />
            </button>
          </div>
        ) : (
          <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-red-500/10 transition-colors" title="Logout">
            <LogOut className="w-4 h-4 text-white/30 hover:text-red-400" />
          </button>
        )}
      </div>
    </div>
  )

  return (
    <div className="flex h-screen overflow-hidden bg-[#0B0B1A]">
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 64 : 240 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="hidden lg:flex flex-col flex-shrink-0 bg-[#080812] border-r border-[#1A1A35] overflow-hidden"
      >
        <SidebarContent />
      </motion.aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/60 z-40" onClick={() => setMobileOpen(false)} />
            <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ duration: 0.25 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-[#080812] border-r border-[#1A1A35] z-50 flex flex-col">
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center justify-between h-14 px-5 bg-[#080812] border-b border-[#1A1A35] flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => { setCollapsed(c => !c); setMobileOpen(o => !o) }}
              className="p-1.5 rounded-lg hover:bg-white/5 transition-colors text-white/50 hover:text-white">
              <Menu className="w-4 h-4" />
            </button>
            {/* Search */}
            <div className="hidden md:flex items-center gap-2 bg-[#0F0F24] border border-[#1A1A35] rounded-lg px-3 py-1.5 w-64">
              <Search className="w-3.5 h-3.5 text-white/25" />
              <input placeholder="Search..." className="bg-transparent text-sm text-white placeholder-white/20 outline-none w-full" />
              <kbd className="text-[9px] text-white/15 font-mono border border-white/10 px-1 rounded">⌘K</kbd>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-1.5 rounded-lg hover:bg-white/5 transition-colors text-white/50 hover:text-white">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#00FF88]" />
            </button>
            <a href="/" target="_blank" rel="noopener noreferrer"
              className="text-xs text-white/30 hover:text-[#00D4FF] transition-colors font-mono hidden sm:block">
              View Site →
            </a>
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#00D4FF]/20 to-[#7B2FBE]/20 border border-[#00D4FF]/25 flex items-center justify-center">
              <span className="text-[10px] font-bold text-[#00D4FF]">{user?.avatar || user?.name?.[0]}</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-5 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
