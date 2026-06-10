import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '../modules/auth/authStore.js'
import AdminLayout from '../layouts/AdminLayout.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import DashboardPage from '../pages/DashboardPage.jsx'
import LeadsPage from '../pages/LeadsPage.jsx'
import BlogsPage from '../pages/BlogsPage.jsx'
import UsersPage from '../pages/UsersPage.jsx'
import AnalyticsPage from '../pages/AnalyticsPage.jsx'
import SettingsPage from '../pages/SettingsPage.jsx'
import SEOManagerPage from '../pages/SEOManagerPage.jsx'
import NewsletterPage from '../pages/NewsletterPage.jsx'
import GeoManagerPage from '../pages/GeoManagerPage.jsx'
import AuditLogsPage from '../pages/AuditLogsPage.jsx'
import MediaLibraryPage from '../pages/MediaLibraryPage.jsx'
import ContactFormsPage from '../pages/ContactFormsPage.jsx'

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuthStore()
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

export default function AdminApp() {
  return (
    <BrowserRouter basename="/admin">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<PrivateRoute><AdminLayout /></PrivateRoute>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="leads" element={<LeadsPage />} />
          <Route path="blogs" element={<BlogsPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="seo-manager" element={<SEOManagerPage />} />
          <Route path="newsletter" element={<NewsletterPage />} />
          <Route path="media-library" element={<MediaLibraryPage />} />
          <Route path="contact-forms" element={<ContactFormsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="geo-manager" element={<GeoManagerPage />} />
            <Route path="audit-logs" element={<AuditLogsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
