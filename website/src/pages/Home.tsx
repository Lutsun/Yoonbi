import About from '../components/About'
import AppPoster from '../components/AppPoster'
import Download from '../components/Download'
import Faq from '../components/Faq'
import FeatureExplorer from '../components/FeatureExplorer'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import Navbar from '../components/Navbar'
import Statement from '../components/Statement'

export default function Home() {
  return (
    <>
      <a
        href="#accueil"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Aller au contenu
      </a>
      <Navbar />
      <main>
        <Hero />
        <Statement />
        <HowItWorks />
        <FeatureExplorer />
        <About />
        <AppPoster />
        <Faq />
        <Download />
      </main>
      <Footer />
    </>
  )
}
