import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

import { INSTAGRAM_URL } from '../data'

const CtaSection = () => {
  const { t } = useTranslation()

  return (
    <section id="implica-te" className="bg-best-ink px-4 sm:px-6 lg:px-10 pb-20 md:pb-24 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1360px] mx-auto rounded-[24px] md:rounded-[34px] bg-best-red text-white px-6 py-16 sm:px-10 sm:py-20 md:py-24 text-center relative overflow-hidden"
      >
        <h2 className="text-[clamp(1.9rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.03em] max-w-[1040px] mx-auto">
          <span className="block">{t('landing.cta.titleLine1')}</span>
          <span className="block">{t('landing.cta.titleLine2')}</span>
        </h2>

        <p className="mt-5 text-[14px] sm:text-[16px] leading-relaxed text-white/80 max-w-[540px] mx-auto">
          {t('landing.cta.subtitle')}
        </p>

        <div className="mt-9">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/[0.45] bg-white/[0.06] hover:bg-white hover:text-best-red px-7 py-3 text-[14px] font-medium text-white transition-all duration-200"
          >
            {t('landing.cta.button')}
          </a>
        </div>
      </motion.div>
    </section>
  )
}

export default CtaSection
