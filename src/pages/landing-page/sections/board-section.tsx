import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

import { BOARD_MEMBERS } from '../data'

const LinkedInGlyph = () => (
  <span className="font-bold text-[11px] leading-none tracking-tight">in</span>
)

const BoardSection = () => {
  const { t } = useTranslation()

  return (
    <div id="consiliul" className="mt-20 md:mt-24 scroll-mt-24">
      <div className="flex items-end gap-6 sm:gap-10">
        <div className="shrink-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-best-red">
            {t('landing.board.eyebrow')}
          </p>
          <h2 className="mt-3 text-[34px] sm:text-[44px] md:text-[50px] font-normal tracking-[-0.03em] leading-[1.02] text-[#111111]">
            {t('landing.board.title')}
          </h2>
        </div>

        <div
          aria-hidden="true"
          className="hidden sm:block h-[14px] md:h-[18px] bg-best-red flex-1 mb-1.5 -mr-5 sm:-mr-10 lg:-mr-16"
        />
      </div>

      {/* 5 Board Member Cards */}
      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {BOARD_MEMBERS.map((member, index) => (
          <motion.article
            key={member.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="group rounded-[20px] bg-white border border-black/[0.08] p-2.5 pb-4 shadow-[0_4px_18px_rgba(0,0,0,0.03)] flex flex-col"
          >
            <div className="aspect-[4/4.35] w-full overflow-hidden rounded-[14px] bg-black/[0.04]">
              <img
                src={member.image}
                alt={member.name}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>

            <div className="mt-3.5 px-1 flex-1 flex flex-col">
              <h3 className="text-[14px] sm:text-[15px] font-semibold text-[#111111] leading-snug">
                {member.name}
              </h3>
              <p className="mt-0.5 text-[11px] sm:text-[12px] text-[#111111]/[0.55] leading-snug">
                {t(member.roleKey)}
              </p>

              <div className="mt-auto pt-3">
                {member.linkedinUrl.trim() ? (
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} LinkedIn`}
                    className="inline-flex w-7 h-7 items-center justify-center rounded-md border border-black/[0.15] text-[#111111]/75 hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-colors"
                  >
                    <LinkedInGlyph />
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    title={t('landing.board.linkedinSoon')}
                    className="inline-flex w-7 h-7 items-center justify-center rounded-md border border-black/10 text-[#111111]/[0.35] cursor-default"
                  >
                    <LinkedInGlyph />
                  </span>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Board 19 Mandate Banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 rounded-[18px] bg-best-ink text-white px-6 py-5 sm:px-9 sm:py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8 relative overflow-hidden"
      >
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-[5px] bg-best-red"
        />

        <div className="shrink-0 pl-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-best-red">
            {t('landing.board.bannerEyebrow')}
          </p>
          <p className="mt-1 text-[18px] sm:text-[22px] font-medium tracking-[-0.02em] leading-tight">
            {t('landing.board.bannerPeriod')}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="hidden md:block w-px h-10 bg-white/[0.15] shrink-0"
        />

        <p className="text-[14px] sm:text-[15px] text-white/75 leading-relaxed pl-2 md:pl-0">
          {t('landing.board.bannerQuote')}
        </p>
      </motion.div>
    </div>
  )
}

export default BoardSection
