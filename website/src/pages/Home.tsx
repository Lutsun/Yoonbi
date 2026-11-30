import About from '../components/About'
import AppPoster from '../components/AppPoster'
import AppShowcase from '../components/AppShowcase'
import CTASection from '../components/CTASection'
import Features from '../components/Features'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Navbar from '../components/Navbar'
import WhyYoonbi from '../components/WhyYoonbi'

export default function Home() {
  return (
    <>
      <a
        href="#accueil"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Features />
        <AppShowcase />
        <AppPoster />
        <WhyYoonbi />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
