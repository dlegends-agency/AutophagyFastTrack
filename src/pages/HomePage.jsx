import Header from '../components/Header'
import Hero from '../components/Hero'
import HeroIntro from '../components/HeroIntro'
import TimelineTracker from '../components/TimelineTracker'
import AppFeatures from '../components/AppFeatures'
import AppPreview from '../components/AppPreview'
import WhyUs from '../components/WhyUs'
import FAQ from '../components/FAQ'
import Blog from '../components/Blog'
import Testimonials from '../components/Testimonials'
import DownloadCTA from '../components/DownloadCTA'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import JsonLd from '../components/JsonLd'
import { pageMeta } from '../data/pageMeta'
import { homeSchema } from '../data/schema'

export default function HomePage() {
  return (
    <>
      <PageMeta {...pageMeta.home} />
      <JsonLd data={homeSchema()} />
      <Header />
      <main>
        <Hero />
        <HeroIntro />
        <TimelineTracker />
        <AppFeatures />
        <AppPreview />
        <WhyUs />
        <FAQ />
        <Blog />
        <Testimonials />
        <DownloadCTA />
      </main>
      <Footer />
    </>
  )
}
