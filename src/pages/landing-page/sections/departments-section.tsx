import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'

import { DEPARTMENTS } from '../data'

const DepartmentsSection = () => {
  const { t } = useTranslation()
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="departamente"
      className="bg-best-ink text-white pt-20 pb-14 md:pt-28 md:pb-20 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-end gap-6 sm:gap-10">
          <div className="shrink-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-best-red">
              {t('landing.departments.eyebrow')}
            </p>
            <h2 className="mt-3 text-[36px] sm:text-[48px] md:text-[56px] font-normal tracking-[-0.03em] leading-[1.02]">
              {t('landing.departments.title')}
            </h2>
          </div>

          <div
            aria-hidden="true"
            className="hidden sm:block h-[14px] md:h-[18px] bg-best-red flex-1 mb-1.5 mr-[calc(50%-50vw)]"
          />
        </div>

        <div className="mt-10 md:mt-12 border-t border-white/[0.12]">
          {DEPARTMENTS.map((dept, index) => {
            const isOpen = openId === dept.id

            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="border-b border-white/[0.12]"
              >
                <button
                  type="button"
                  onClick={() => toggle(dept.id)}
                  aria-expanded={isOpen}
                  aria-controls={`dept-panel-${dept.id}`}
                  className="group w-full text-left py-7 sm:py-8 grid grid-cols-[68px_1fr_32px] lg:grid-cols-[120px_minmax(0,1.25fr)_minmax(0,1fr)_40px] gap-x-4 sm:gap-x-6 gap-y-4 items-center hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors"
                >
                  <span className="text-[38px] sm:text-[50px] lg:text-[56px] font-medium tracking-[-0.04em] leading-none text-best-red">
                    {dept.code}
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-[19px] sm:text-[22px] font-medium text-white leading-tight">
                      {t(dept.titleKey)}
                    </h3>
                    <p className="mt-1.5 text-[13px] sm:text-[14px] leading-relaxed text-white/[0.55] max-w-[460px]">
                      {t(dept.summaryKey)}
                    </p>
                  </div>

                  <div className="hidden lg:flex flex-col items-end gap-2">
                    {dept.workingGroups && (
                      <>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-white/40">
                          {t('landing.departments.workingGroupsLabel')}
                        </span>
                        <div className="flex flex-wrap justify-end gap-1.5">
                          {dept.workingGroups.map((group) => (
                            <span
                              key={group.id}
                              className="rounded-full border border-white/[0.15] bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-white/75"
                            >
                              {t(group.labelKey)}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className={`flex justify-end items-center text-[22px] text-white/[0.45] group-hover:text-best-red transition-transform duration-250 ${
                      isOpen ? 'rotate-90 text-best-red' : 'group-hover:translate-x-1'
                    }`}
                  >
                    →
                  </span>

                  {dept.workingGroups && (
                    <div className="lg:hidden col-span-3 flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[10px] uppercase tracking-[0.14em] text-white/40 mr-1.5">
                        {t('landing.departments.workingGroupsLabel')}
                      </span>
                      {dept.workingGroups.map((group) => (
                        <span
                          key={group.id}
                          className="rounded-full border border-white/[0.15] bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-white/75"
                        >
                          {t(group.labelKey)}
                        </span>
                      ))}
                    </div>
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`dept-panel-${dept.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pt-1 pl-[84px] sm:pl-[92px] lg:pl-[144px] pr-2 sm:pr-10 space-y-5">
                        <p className="text-[14px] sm:text-[15px] leading-relaxed text-white/75 max-w-[68ch]">
                          {t(dept.detailKey)}
                        </p>
                        <p className="text-[13px] text-best-red font-medium">
                          {t(dept.highlightsKey)}
                        </p>

                        {dept.workingGroups && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                            {dept.workingGroups.map((group) => (
                              <div
                                key={group.id}
                                className="rounded-[16px] border border-white/10 bg-white/[0.03] p-4"
                              >
                                <h4 className="text-[14px] font-medium text-white">
                                  {t(group.labelKey)}
                                </h4>
                                <p className="mt-1.5 text-[12px] leading-relaxed text-white/[0.55]">
                                  {t(group.descriptionKey)}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default DepartmentsSection
