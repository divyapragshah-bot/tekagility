import { Outlet } from 'react-router-dom'
import Navbar from '../components/shared/Navbar.jsx'
import Footer from '../components/shared/Footer.jsx'
import CursorGlow from '../components/animations/CursorGlow.jsx'
import NotificationContainer from '../components/ui/NotificationContainer.jsx'
import NewsletterBar from '../components/shared/NewsletterBar.jsx'

export default function MainLayout() {
  return (
    <div className="relative min-h-screen bg-[#050510]">
      <CursorGlow />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <NewsletterBar />
      <NotificationContainer />
    </div>
  )
}
