import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { animate, motion, useInView } from 'framer-motion'

import { ABOUT_STATS, BEST_EU_URL, type StatCardConfig } from '../data'

const AnimatedCounter = ({ value, suffix }: { value: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement | null>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setDisplayValue(value)
      return
    }

    const controls = animate(0, value, {
      duration: 1.25,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest))
    })

    return () => controls.stop()
  }, [isInView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  )
}

const statSurfaceClass = (variant: StatCardConfig['variant']) => {
  if (variant === 'red') {
    return 'bg-best-red text-white border border-transparent'
  }
  if (variant === 'light') {
    return 'bg-white text-[#111111] border border-black/[0.15]'
  }
  return 'bg-best-ink text-white border border-transparent'
}

const statLabelClass = (variant: StatCardConfig['variant']) =>
  variant === 'light' ? 'text-[#111111]/[0.45]' : 'text-white/50'

const AboutSection = () => {
  const { t } = useTranslation()

  return (
    <div id="despre-noi" className="scroll-mt-24">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.4 }}
        className="text-[11px] font-medium uppercase tracking-[0.16em] text-best-red"
      >
        {t('landing.about.eyebrow')}
      </motion.p>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-14 items-start">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-[36px] sm:text-[48px] md:text-[54px] font-normal leading-[1.05] tracking-[-0.035em] text-[#111111]"
        >
          <span className="block">{t('landing.about.titleLine1')}</span>
          <span className="block text-best-red">{t('landing.about.titleLine2')}</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4 text-[14px] sm:text-[15px] leading-[1.6] text-[#111111]/70 max-w-[56ch]"
        >
          <p>{t('landing.about.p1')}</p>
          <p>{t('landing.about.p2')}</p>
          <p>
            <strong className="font-semibold text-best-red">
              {t('landing.about.p3Highlight')}
            </strong>{' '}
            {t('landing.about.p3Rest')}
          </p>
          <p className="pt-1">
            {t('landing.about.bestLinkPrefix')}{' '}
            <a
              href={BEST_EU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#111111] underline underline-offset-4 decoration-black/30 hover:text-best-red hover:decoration-best-red transition-colors"
            >
              <span>{t('landing.about.bestLinkText')}</span>
              <span aria-hidden="true" className="text-[12px]">
                ↗
              </span>
            </a>
          </p>
        </motion.div>
      </div>

      {/* 4 Bento Stat Cards */}
      <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.55fr_1fr_0.95fr_0.95fr] gap-4">
        {ABOUT_STATS.map((stat, index) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className={`rounded-[22px] p-6 sm:p-7 min-h-[190px] sm:min-h-[240px] lg:min-h-[295px] flex flex-col justify-between ${statSurfaceClass(
              stat.variant
            )}`}
          >
            <span
              className={`text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] ${statLabelClass(
                stat.variant
              )}`}
            >
              {t(stat.labelKey)}
            </span>

            <p
              className={`font-normal tracking-[-0.04em] leading-none ${
                stat.wide
                  ? 'text-[58px] sm:text-[74px] xl:text-[88px]'
                  : 'text-[48px] sm:text-[56px] xl:text-[64px]'
              }`}
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default AboutSection
