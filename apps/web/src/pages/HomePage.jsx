import { Helmet } from 'react-helmet-async'
import HeroSection from '../features/home/HeroSection.jsx'
import IntelligenceEngine from '../features/home/IntelligenceEngine.jsx'
import ServiceUniverse from '../features/home/ServiceUniverse.jsx'
import IndustriesSection from '../features/home/IndustriesSection.jsx'
import WhyTekAgility from '../features/home/WhyTekAgility.jsx'
import LeadershipSection from '../features/home/LeadershipSection.jsx'
import TestimonialsSection from '../features/home/TestimonialsSection.jsx'
import ContactCTA from '../features/home/ContactCTA.jsx'

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>TekAgility Systems | Intelligent. Scalable. Secure.</title>
        <meta name="description" content="TekAgility Systems - AI, Cybersecurity, Cloud, Digital Transformation and Quantum Consulting for Future-Ready Enterprises. Book a free assessment today." />
        <meta property="og:title" content="TekAgility Systems | Intelligent. Scalable. Secure." />
        <meta property="og:description" content="Empowering Businesses. Enabling Intelligence. Driving Growth." />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "TekAgility Systems",
          "url": "https://tekagility.com",
          "logo": "https://tekagility.com/logo.svg",
          "description": "AI, Cybersecurity, Cloud, Digital Transformation and Quantum Consulting",
          "founder": { "@type": "Person", "name": "Pragnesh Shah" },
          "areaServed": "India",
          "knowsAbout": ["Artificial Intelligence", "Cybersecurity", "Cloud Computing", "Digital Transformation", "Quantum Computing", "GRC", "BFSI Solutions"]
        })}</script>
      </Helmet>
      <HeroSection />
      <IntelligenceEngine />
      <ServiceUniverse />
      <IndustriesSection />
      <WhyTekAgility />
      <LeadershipSection />
      <TestimonialsSection />
      <ContactCTA />
    </>
  )
}
