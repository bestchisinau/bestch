import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

import { GALLERY_SLIDES } from '../data'

const formatIndex = (n: number) => String(n).padStart(2, '0')

const GallerySection = () => {
  const { t } = useTranslation()
  const total = GALLERY_SLIDES.length
  const [activeIndex, setActiveIndex] = useState(2) // Default 03 / 07 as in mockup
  const [cardStep, setCardStep] = useState(375)
  const pointerStartX = useRef<number | null>(null)

  useEffect(() => {
    const updateStep = () => {
      const w = window.innerWidth
      if (w < 640) setCardStep(285)
      else if (w < 1024) setCardStep(335)
      else setCardStep(380)
    }
    updateStep()
    window.addEventListener('resize', updateStep)
    return () => window.removeEventListener('resize', updateStep)
  }, [])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return
    const delta = e.clientX - pointerStartX.current
    pointerStartX.current = null
    if (Math.abs(delta) < 42) return
    if (delta < 0) goNext()
    else goPrev()
  }

  const getOffset = (index: number) => {
    let diff = index - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  const progressPct = ((activeIndex + 1) / total) * 100

  return (
    <section
      id="galerie"
      className="bg-best-ink text-white pt-14 pb-20 md:pt-20 md:pb-28 overflow-x-clip scroll-mt-16"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goPrev()
        if (e.key === 'ArrowRight') goNext()
      }}
      aria-label={t('landing.gallery.title')}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-best-red">
              {t('landing.gallery.eyebrow')}
            </p>
            <h2 className="mt-3 text-[36px] sm:text-[48px] md:text-[56px] font-normal tracking-[-0.03em] leading-[1.02]">
              {t('landing.gallery.title')}
            </h2>
          </div>

          <div className="flex items-center gap-4 md:pb-2">
            <div className="hidden sm:block w-[160px] md:w-[220px] h-[2px] bg-white/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white rounded-full"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <button
              type="button"
              onClick={goPrev}
              aria-label={t('landing.gallery.prev')}
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white/50 hover:bg-white/[0.06] transition-colors"
            >
              ←
            </button>

            <span className="text-[12px] sm:text-[13px] font-medium tabular-nums text-white/75 min-w-[56px] text-center">
              {formatIndex(activeIndex + 1)} / {formatIndex(total)}
            </span>

            <button
              type="button"
              onClick={goNext}
              aria-label={t('landing.gallery.next')}
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white/50 hover:bg-white/[0.06] transition-colors"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Staggered Horizontal Gallery Stage */}
      <div
        className="mt-12 md:mt-14 relative h-[360px] sm:h-[420px] md:h-[470px] w-full flex items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {GALLERY_SLIDES.map((slide, index) => {
          const offset = getOffset(index)
          const absOffset = Math.abs(offset)
          const isVisible = absOffset <= 2

          const xSpacing =
            absOffset === 0
              ? 0
              : absOffset === 1
                ? offset * cardStep
                : offset * Math.round(cardStep * 0.9)

          const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.85 : 0.72
          const yShift = absOffset === 0 ? 14 : absOffset === 1 ? -14 : -34
          const opacity = !isVisible ? 0 : absOffset === 0 ? 1 : absOffset === 1 ? 0.65 : 0.34
          const zIndex = 30 - absOffset * 10

          return (
            <motion.figure
              key={slide.id}
              onClick={() => offset !== 0 && setActiveIndex(index)}
              initial={false}
              animate={{
                x: xSpacing,
                y: yShift,
                scale,
                opacity
              }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              style={{ zIndex }}
              className={`absolute w-[250px] sm:w-[290px] md:w-[330px] ${
                offset !== 0 ? 'cursor-pointer' : ''
              } ${!isVisible ? 'pointer-events-none' : ''}`}
            >
              <div
                className={`overflow-hidden rounded-[20px] bg-white/[0.06] border transition-colors ${
                  absOffset === 0 ? 'border-white/20 shadow-[0_24px_70px_rgba(0,0,0,0.55)]' : 'border-white/10'
                } aspect-[4/4.2]`}
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  draggable={false}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-[filter] duration-500 ${
                    absOffset === 0 ? 'grayscale-0' : 'grayscale-[45%]'
                  }`}
                />
              </div>

              <figcaption className="mt-4 px-1">
                <p
                  className={`text-[14px] sm:text-[15px] font-medium transition-colors ${
                    absOffset === 0 ? 'text-white' : 'text-white/[0.65]'
                  }`}
                >
                  {t(slide.titleKey)}
                </p>
                <p className="text-[12px] text-white/40 mt-0.5">{t(slide.dateKey)}</p>
              </figcaption>
            </motion.figure>
          )
        })}
      </div>

      {/* Dot indicators for quick jump on mobile */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {GALLERY_SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`${formatIndex(index + 1)} ${t(slide.titleKey)}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? 'w-7 bg-best-red'
                : 'w-1.5 bg-white/25 hover:bg-white/[0.45]'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default GallerySection
