import { create } from 'zustand'

// ─── UI Store ─────────────────────────────────────────────────────────────────
export const useUIStore = create((set) => ({
  theme: 'dark',
  mobileMenuOpen: false,
  searchOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  setSearchOpen: (open) => set({ searchOpen: open }),
}))

// ─── Lead / Form Store ────────────────────────────────────────────────────────
export const useLeadStore = create((set) => ({
  consultationModalOpen: false,
  assessmentType: null,
  setConsultationModalOpen: (open) => set({ consultationModalOpen: open }),
  setAssessmentType: (type) => set({ assessmentType: type }),
}))

// ─── Notification Store ───────────────────────────────────────────────────────
export const useNotificationStore = create((set, get) => ({
  notifications: [],

  addNotification: (notification) => {
    const id = Date.now()
    set((s) => ({
      notifications: [...s.notifications, { id, ...notification }],
    }))
    if (notification.duration !== 0) {
      setTimeout(() => get().removeNotification(id), notification.duration || 4000)
    }
    return id
  },

  removeNotification: (id) =>
    set((s) => ({ notifications: s.notifications.filter((n) => n.id !== id) })),

  success: (message, title = 'Success') =>
    get().addNotification({ type: 'success', title, message }),

  error: (message, title = 'Error') =>
    get().addNotification({ type: 'error', title, message }),

  info: (message, title = 'Info') =>
    get().addNotification({ type: 'info', title, message }),
}))
