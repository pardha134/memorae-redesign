import MainLayout from './layout/MainLayout'
import Header from './components/Header'
import Hero from './components/Hero'
import ChatPreview from './components/ChatPreview'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import UseCases from './components/UseCases'
import SocialProof from './components/SocialProof'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

function App() {
  return (
    <MainLayout>
      <Header />
      <Hero />
      <ChatPreview />
      <HowItWorks />
      <Features />
      <UseCases />
      <SocialProof />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </MainLayout>
  )
}

export default App
