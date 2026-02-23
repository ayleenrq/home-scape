import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import StatsSection from './components/StatsSection'
import DiscoverSection from './components/DiscoverSection'
import PremierHousesSection from './components/PremierHousesSection'
import FAQSection from './components/FAQSection'
import TestimonialsSection from './components/TestimonialsSection'
import CTABannerSection from './components/CTABannerSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-[#F7F6F2] text-gray-800 font-sans antialiased">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <DiscoverSection />
      <PremierHousesSection />
      <FAQSection />
      <TestimonialsSection />
      <CTABannerSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default App
