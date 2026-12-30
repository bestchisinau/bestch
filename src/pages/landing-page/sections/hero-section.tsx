import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useScroll, useTransform } from 'framer-motion'

import { HERO_POLAROIDS } from '../data'

const HeroSection = () => {
  const { t } = useTranslation()
  const sectionRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  })

  const leftTopY = useTransform(scrollYProgress, [0, 1], [0, -34])
  const leftBottomY = useTransform(scrollYProgress, [0, 1], [0, -18])
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -46])
  const parallaxValues = [leftTopY, leftBottomY, rightY]

  const tickerItems = t('landing.hero.ticker', { returnObjects: true }) as string[]
  const safeTicker = Array.isArray(tickerItems) ? tickerItems : []

  const scrollTo = (id: string) => {
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative hero-grid-bg text-[#111111] rounded-b-[28px] md:rounded-b-[44px] pt-[98px] md:pt-[118px] overflow-x-clip z-10"
    >
      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-12 md:pt-14 md:pb-20 lg:min-h-[640px] xl:min-h-[690px] flex flex-col items-center justify-center">
        {/* Desktop floating polaroid cards */}
        {HERO_POLAROIDS.map((card, index) => (
          <motion.div
            key={card.id}
            style={{ y: parallaxValues[index] ?? 0 }}
            initial={{ opacity: 0, scale: 0.9, rotate: card.rotation - 4 }}
            animate={{ opacity: 1, scale: 1, rotate: card.rotation }}
            transition={{
              duration: 0.65,
              delay: 0.15 + index * 0.1,
              ease: [0.22, 1, 0.36, 1]
            }}
            whileHover={{ scale: 1.05, rotate: card.rotation * 0.4, zIndex: 30 }}
            className={`hidden lg:block absolute ${card.className} z-10 cursor-default`}
          >
            <div className="bg-white rounded-[14px] p-2 pb-4 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-black/[0.06]">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-black/5">
                <img
                  src={card.image}
                  alt={t(card.labelKey)}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-center text-[12px] font-medium text-[#111111]/75 tracking-tight">
                {t(card.labelKey)}
              </p>
            </div>
            {card.id === 'summer-course' && (
              <p className="mt-3 text-right pr-2 text-[14px] italic font-medium text-[#111111]/70">
                {t('landing.hero.andMore')}
              </p>
            )}
          </motion.div>
        ))}

        {/* Centered Hero Content */}
        <div className="relative z-20 max-w-[960px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center rounded-full border border-black/[0.15] bg-white/[0.85] px-4 py-1.5 text-[11px] sm:text-[12px] font-medium text-[#111111]/80 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
          >
            {t('landing.hero.badge')}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[clamp(2.55rem,5.5vw,5.15rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[#111111]"
          >
            <span className="block sm:whitespace-nowrap">{t('landing.hero.titleLine1')}</span>
            <span className="block text-best-red">{t('landing.hero.titleLine2')}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[680px] mx-auto text-[15px] sm:text-[17px] leading-[1.55] text-[#111111]/[0.65] font-normal"
          >
            <span className="sm:block">{t('landing.hero.subtitleLine1')}</span>{' '}
            <span className="sm:block">{t('landing.hero.subtitleLine2')}</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollTo('despre-noi')}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#111111] hover:bg-[#242424] text-white px-6 py-3 text-[14px] font-medium transition-colors shadow-[0_10px_24px_rgba(0,0,0,0.12)]"
            >
              <span>{t('landing.hero.learnMore')}</span>
              <span
                aria-hidden="true"
                className="text-best-red transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              >
                ↘
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('implica-te')}
              className="inline-flex items-center rounded-full border border-black/25 bg-white/75 hover:bg-white hover:border-black/[0.45] text-[#111111] px-6 py-3 text-[14px] font-medium transition-all"
            >
              {t('landing.hero.becomeMember')}
            </button>
          </motion.div>
        </div>

        {/* Mobile / Tablet compact polaroid strip */}
        <div className="lg:hidden mt-12 w-full max-w-[680px] mx-auto grid grid-cols-3 gap-3 sm:gap-5 px-1">
          {HERO_POLAROIDS.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 + index * 0.08 }}
              style={{ rotate: index === 0 ? -4 : index === 1 ? 2 : 5 }}
              className="bg-white rounded-[10px] p-1.5 pb-2.5 shadow-[0_12px_28px_rgba(0,0,0,0.1)] border border-black/[0.06]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-black/5">
                <img
                  src={card.image}
                  alt={t(card.labelKey)}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-1.5 text-center text-[10px] sm:text-[11px] font-medium text-[#111111]/75 truncate">
                {t(card.labelKey)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Static Bottom Highlights Bar */}
      <div className="border-t border-black/[0.08] py-4 sm:py-5 rounded-b-[28px] md:rounded-b-[44px]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-center gap-x-7 md:gap-x-10 gap-y-2.5">
          {safeTicker.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2.5 text-[13px] sm:text-[14px] text-[#111111]/[0.65] font-normal whitespace-nowrap"
            >
              <span aria-hidden="true" className="text-best-red text-[11px]">
                ✦
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSection
