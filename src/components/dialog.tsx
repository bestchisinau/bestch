import { FormEvent, useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'

import { setDialogVisibility } from '../store/reducers/dialog-visible-slice'
import { CONTACT_EMAIL, INSTAGRAM_URL } from '../pages/landing-page/data'

type StateProps = {
  dialog: {
    visible: boolean
  }
}

const Dialog = () => {
  const visible = useSelector((state: StateProps) => state.dialog.visible)
  const dispatch = useDispatch()
  const { t } = useTranslation()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!visible) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dispatch(setDialogVisibility())
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [visible, dispatch])

  const handleClose = () => {
    setSubmitted(false)
    dispatch(setDialogVisibility())
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim() || !message.trim()) return

    if (CONTACT_EMAIL.trim()) {
      const subject = encodeURIComponent(
        name.trim() ? `BEST Chișinău — ${name.trim()}` : 'BEST Chișinău — Contact'
      )
      const body = encodeURIComponent(`${message.trim()}\n\nFrom: ${email.trim()}`)
      window.location.href = `mailto:${CONTACT_EMAIL.trim()}?subject=${subject}&body=${body}`
    }

    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/[0.65] backdrop-blur-sm px-4"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-dialog-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[540px] rounded-[24px] bg-[#141414] border border-white/[0.12] text-white p-6 sm:p-9 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="contact-dialog-title"
                  className="text-[26px] sm:text-[32px] font-medium tracking-tight leading-tight"
                >
                  {t('landing.dialog.title')}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-white/60">
                  {t('landing.dialog.subtitle')}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-9 h-9 shrink-0 rounded-full border border-white/[0.15] flex items-center justify-center text-white/70 hover:text-white hover:border-white/[0.35] transition-colors"
                aria-label={t('landing.dialog.close')}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M2 2L12 12M12 2L2 12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {CONTACT_EMAIL.trim() && (
              <p className="mt-3 text-[13px] text-white/[0.55]">
                {t('landing.dialog.mailtoHint')}{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL.trim()}`}
                  className="text-white underline underline-offset-4 hover:text-best-red transition-colors"
                >
                  {CONTACT_EMAIL.trim()}
                </a>
              </p>
            )}

            {submitted ? (
              <div className="mt-7 rounded-[18px] bg-white/[0.04] border border-white/10 p-6">
                <h3 className="text-[20px] font-medium text-white">
                  {t('landing.dialog.sentTitle')}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/[0.65]">
                  {t('landing.dialog.sentBody')}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-best-red hover:bg-best-red-dark px-5 py-2.5 text-[14px] font-medium text-white transition-colors"
                  >
                    {t('landing.dialog.instagramCta')}
                    <span aria-hidden="true">↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-full border border-white/[0.15] px-5 py-2.5 text-[14px] text-white/75 hover:text-white hover:border-white/[0.35] transition-colors"
                  >
                    {t('landing.dialog.close')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('landing.dialog.namePlaceholder')}
                  className="w-full rounded-[14px] bg-white/[0.04] border border-white/[0.15] px-4 py-3 text-[14px] text-white placeholder:text-white/[0.35] focus:outline-none focus:border-white/[0.45] transition-colors"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('landing.dialog.emailPlaceholder')}
                  className="w-full rounded-[14px] bg-white/[0.04] border border-white/[0.15] px-4 py-3 text-[14px] text-white placeholder:text-white/[0.35] focus:outline-none focus:border-white/[0.45] transition-colors"
                />
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t('landing.dialog.messagePlaceholder')}
                  className="w-full rounded-[14px] bg-white/[0.04] border border-white/[0.15] px-4 py-3 text-[14px] text-white placeholder:text-white/[0.35] focus:outline-none focus:border-white/[0.45] transition-colors resize-none"
                />
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-best-red hover:bg-best-red-dark px-6 py-3 text-[14px] font-medium text-white transition-colors"
                  >
                    <span>{t('landing.dialog.send')}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-white/[0.55] hover:text-white transition-colors"
                  >
                    Instagram ↗
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Dialog
