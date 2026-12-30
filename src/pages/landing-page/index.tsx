import HeroSection from './sections/hero-section'
import EventsSection from './sections/events-section'
import AboutSection from './sections/about-section'
import BoardSection from './sections/board-section'
import DepartmentsSection from './sections/departments-section'
import GallerySection from './sections/gallery-section'
import CtaSection from './sections/cta-section'

const LandingPage = () => {
  return (
    <div className="w-full bg-best-ink overflow-x-clip">
      <HeroSection />
      <EventsSection />

      {/* Shared rounded light card for 01 Despre noi & 02 Consiliul */}
      <section className="bg-best-ink px-3 sm:px-5 lg:px-8 py-4">
        <div className="max-w-[1380px] mx-auto rounded-[28px] md:rounded-[40px] bg-best-surface text-[#111111] px-5 sm:px-10 lg:px-16 py-14 sm:py-20 md:py-24 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
          <AboutSection />
          <BoardSection />
        </div>
      </section>

      <DepartmentsSection />
      <GallerySection />
      <CtaSection />
    </div>
  )
}

export default LandingPage
