import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhySparkleClean from './components/WhySparkleClean'
import Services from './components/Services'
import Pricing from './components/Pricing'
import BookingProcess from './components/BookingProcess'
import Team from './components/Team'
import BeforeAfter from './components/BeforeAfter'
import Testimonials from './components/Testimonials'
import CoverageArea from './components/CoverageArea'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <WhySparkleClean />
        <Services />
        <Pricing />
        <BookingProcess />
        <Team />
        <BeforeAfter />
        <Testimonials />
        <CoverageArea />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
