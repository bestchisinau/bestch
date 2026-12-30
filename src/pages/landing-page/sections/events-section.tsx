import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'

import { fetchCmsPages, normalizePath, type CmsPage } from '../../../lib/cms'
import { PRIMARY_EVENTS } from '../data'

type ResolvedEvent = {
  key: string
  title: string
  tag: string
  description: string
  url: string
  isExternal: boolean
}

const EventsSection = () => {
  const { t } = useTranslation()
  const [cmsPages, setCmsPages] = useState<CmsPage[]>([])
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    let active = true
    fetchCmsPages().then((result) => {
      if (active) setCmsPages(result)
    })
    return () => {
      active = false
    }
  }, [])

  const { primaryEvents, extraEvents } = useMemo(() => {
    const usablePages = cmsPages.filter((page) => normalizePath(page.page_url) !== '/')
    const matchedCmsKeys = new Set<string>()

    const primary: ResolvedEvent[] = PRIMARY_EVENTS.map((config) => {
      const match = usablePages.find((page) => {
        const normalizedUrl = normalizePath(page.page_url)
        const normalizedTitle = page.title.trim().toLowerCase()
        return (
          config.matchPaths.includes(normalizedUrl) ||
          config.matchTitles.includes(normalizedTitle)
        )
      })

      if (match) {
        matchedCmsKeys.add(normalizePath(match.page_url))
      }

      const isExternal = match?.url_type === 'external'
      return {
        key: config.id,
        title: t(config.titleKey),
        tag: t(config.tagKey),
        description: t(config.descriptionKey),
        url: isExternal ? match.url : (match?.page_url ?? config.fallbackPath),
        isExternal
      }
    })

    const extra: ResolvedEvent[] = usablePages
      .filter((page) => !matchedCmsKeys.has(normalizePath(page.page_url)))
      .map((page) => {
        const isExternal = page.url_type === 'external'
        return {
          key: `cms-${normalizePath(page.page_url)}`,
          title: t(page.title),
          tag: t('landing.events.extraTag'),
          description: t('landing.events.extraDescription'),
          url: isExternal ? page.url : page.page_url,
          isExternal
        }
      })

    return { primaryEvents: primary, extraEvents: extra }
  }, [cmsPages, t])

  const renderRow = (event: ResolvedEvent, index: number) => {
    const rowInner = (
      <>
        <span className="text-[24px] sm:text-[30px] lg:text-[34px] font-medium tracking-[-0.025em] text-white group-hover:text-white transition-colors leading-tight">
          {event.title}
        </span>

        <span className="inline-flex w-fit items-center rounded-full border border-white/[0.15] px-3 py-1 text-[11px] font-medium text-white/[0.65] group-hover:border-white/30 group-hover:text-white/90 transition-colors">
          {event.tag}
        </span>

        <span className="text-[13px] sm:text-[14px] leading-relaxed text-white/[0.55] group-hover:text-white/75 transition-colors max-w-[460px]">
          {event.description}
        </span>

        <span
          aria-hidden="true"
          className="hidden md:flex justify-end items-center text-[22px] text-white/[0.45] group-hover:text-best-red transition-all duration-200 group-hover:translate-x-1.5"
        >
          →
        </span>
      </>
    )

    const rowClasses =
      'group grid grid-cols-1 md:grid-cols-[minmax(190px,1.2fr)_140px_minmax(0,2fr)_44px] gap-y-3 md:gap-x-6 items-center py-6 sm:py-7 border-b border-white/[0.12] hover:bg-white/[0.025] md:px-3 -mx-0 md:-mx-3 rounded-lg transition-colors'

    return (
      <motion.div
        key={event.key}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      >
        {event.isExternal ? (
          <a
            href={event.url}
            target="_blank"
            rel="noopener noreferrer"
            className={rowClasses}
          >
            {rowInner}
          </a>
        ) : (
          <Link to={event.url} className={rowClasses}>
            {rowInner}
          </Link>
        )}
      </motion.div>
    )
  }

  return (
    <section
      id="evenimente"
      className="bg-best-ink text-white pt-20 pb-16 md:pt-28 md:pb-24 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-end gap-6 sm:gap-10">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0 text-[36px] sm:text-[48px] md:text-[56px] font-normal tracking-[-0.03em] leading-[1.02]"
          >
            {t('landing.events.title')}
          </motion.h2>

          <div
            aria-hidden="true"
            className="hidden sm:block h-[14px] md:h-[18px] bg-best-red flex-1 mb-1.5 mr-[calc(50%-50vw)]"
          />
        </div>

        <div className="mt-10 md:mt-12 border-t border-white/[0.12]">
          {primaryEvents.map((event, index) => renderRow(event, index))}

          <AnimatePresence initial={false}>
            {expanded && extraEvents.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                {extraEvents.map((event, index) => renderRow(event, index))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-7 flex justify-end">
          {extraEvents.length > 0 ? (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="text-[14px] sm:text-[15px] text-white/80 hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
            >
              {expanded ? t('landing.events.seeLess') : t('landing.events.seeMore')}
            </button>
          ) : (
            <Link
              to="/about-us"
              className="text-[14px] sm:text-[15px] text-white/80 hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
            >
              {t('landing.events.seeMore')}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

export default EventsSection
