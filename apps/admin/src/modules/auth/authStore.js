import { create } from 'zustand'

const DEMO_USERS = [
  { id: 1, email: 'admin@tekagility.com', password: 'Admin@123', name: 'Super Admin', role: 'super_admin', avatar: 'SA' },
  { id: 2, email: 'marketing@tekagility.com', password: 'Marketing@123', name: 'Marketing Admin', role: 'marketing_admin', avatar: 'MA' },
  { id: 3, email: 'content@tekagility.com', password: 'Content@123', name: 'Content Admin', role: 'content_admin', avatar: 'CA' },
  { id: 4, email: 'sales@tekagility.com', password: 'Sales@123', name: 'Sales Admin', role: 'sales_admin', avatar: 'SA' },
]

export const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem('tek_admin_user') || 'null'),
  token: localStorage.getItem('tek_admin_token') || null,
  isAuthenticated: !!localStorage.getItem('tek_admin_token'),

  login: (email, password) => {
    const user = DEMO_USERS.find(u => u.email === email && u.password === password)
    if (!user) throw new Error('Invalid credentials')
    const token = `demo_token_${user.id}_${Date.now()}`
    const { password: _, ...safeUser } = user
    localStorage.setItem('tek_admin_user', JSON.stringify(safeUser))
    localStorage.setItem('tek_admin_token', token)
    set({ user: safeUser, token, isAuthenticated: true })
    return safeUser
  },

  logout: () => {
    localStorage.removeItem('tek_admin_user')
    localStorage.removeItem('tek_admin_token')
    set({ user: null, token: null, isAuthenticated: false })
  },

  hasPermission: (permission) => {
    const { user } = get()
    if (!user) return false
    if (user.role === 'super_admin') return true
    const rolePermissions = {
      marketing_admin: ['view_analytics', 'manage_newsletter', 'manage_seo', 'view_leads'],
      content_admin: ['manage_blogs', 'manage_cms', 'manage_media', 'view_analytics'],
      sales_admin: ['manage_leads', 'manage_crm', 'view_analytics', 'view_contact_forms'],
    }
    return (rolePermissions[user.role] || []).includes(permission)
  },
}))
