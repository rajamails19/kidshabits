import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Assessments from './components/Assessments'
import Features from './components/Features'
import Activities from './components/Activities'
import VoiceAssistant from './components/VoiceAssistant'
import HowItWorks from './components/HowItWorks'
import Trust from './components/Trust'
import Testimonials from './components/Testimonials'
import Blog from './components/Blog'
import Pricing from './components/Pricing'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

function App() {
  return (
    <div style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>
      <Navbar />
      <main>
        <Hero />
        <Assessments />
        <Features />
        <Activities />
        <VoiceAssistant />
        <HowItWorks />
        <Trust />
        <Testimonials />
        <Blog />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
