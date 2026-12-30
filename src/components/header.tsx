import { Fragment, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { AnimatePresence, motion } from 'framer-motion'

import { setDialogVisibility } from '../store/reducers/dialog-visible-slice'
import { setLanguage } from '../store/reducers/language-slice'
import HamburgerMenu from './hamburger-menu'
import MobileDrawer from './mobile-drawer'
import LanguageDropdownMenu from './language-dropdown-menu'
import bestChisinauLight from '../assets/best-chisinau.webp'
import bestChisinauDark from '../assets/best-chisinau-dark.webp'
import ellipse from '../assets/ellipse.svg'

type LanguageState = {
  language: {
    language: string
  }
}

const SECTION_NAV_ITEMS = [
  { id: 'evenimente', labelKey: 'landing.nav.events' },
  { id: 'despre-noi', labelKey: 'landing.nav.about' },
  { id: 'departamente', labelKey: 'landing.nav.departments' }
] as const

const Header = () => {
  const [drawerOpened, setDrawerOpened] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('despre-noi')
  const drawerRef = useRef(null)
  const scrollLockUntilRef = useRef<number>(0)

  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { t, i18n } = useTranslation()
  const dispatch = useDispatch()
  const currentLanguage = useSelector((state: LanguageState) => state.language.language)

  const isRubeGoldbergPage = pathname === '/rube-goldberg'
  const isHomePage = pathname === '/'
  const copy = (ro: string, en: string) => (i18n.language.startsWith('en') ? en : ro)

  useEffect(() => {
    if (isRubeGoldbergPage) return
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isRubeGoldbergPage])

  useEffect(() => {
    if (!isHomePage) return
    const spySections = [
      { id: 'evenimente', nav: 'evenimente' },
      { id: 'despre-noi', nav: 'despre-noi' },
      { id: 'consiliul', nav: 'despre-noi' },
      { id: 'departamente', nav: 'departamente' }
    ]

    const updateActiveFromScroll = () => {
      if (Date.now() < scrollLockUntilRef.current) return
      if (window.scrollY < 260) {
        setActiveSection('despre-noi')
        return
      }
      // If near the very bottom of the page, keep Departamente highlighted
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120
      if (nearBottom) {
        setActiveSection('departamente')
        return
      }

      const probeY = window.innerHeight * 0.34
      let current = 'despre-noi'
      for (const section of spySections) {
        const el = document.getElementById(section.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= probeY) {
          current = section.nav
        }
      }
      setActiveSection(current)
    }

    const releaseScrollLock = () => {
      scrollLockUntilRef.current = 0
    }

    updateActiveFromScroll()
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true })
    window.addEventListener('wheel', releaseScrollLock, { passive: true })
    window.addEventListener('touchmove', releaseScrollLock, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll)
      window.removeEventListener('wheel', releaseScrollLock)
      window.removeEventListener('touchmove', releaseScrollLock)
    }
  }, [isHomePage])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileMenuOpen])

  if (isRubeGoldbergPage) {
    const rubeGoldbergLinks = [
      { title: copy('Despre', 'About'), href: '#despre' },
      { title: copy('Provocare', 'Challenge'), href: '#provocare' },
      { title: copy('Program', 'Programme'), href: '#program' },
      { title: copy('Echipe', 'Teams'), href: '#echipe' },
      { title: 'FAQ', href: '#faq' }
    ]

    return (
      <header className="w-full absolute z-40 pt-[15px] xl:pt-[40px] transform-gpu bg-[#0a2f50]">
        <div className="max-w-[1400px] h-[75px] mx-auto xl:px-[75px] px-[18px] text-white flex justify-between items-center transition-[padding] duration-500">
          <div className="sm:static absolute left-0 sm:w-auto w-screen text-center">
            <Link to="/" className="inline-block sm:opacity-80 sm:hover:opacity-100 transition-opacity">
              <img
                src={bestChisinauLight}
                alt="BEST Chisinau"
                className="h-[100px] xl:h-[140px] w-auto sm:mx-0 mx-auto"
                loading="lazy"
              />
            </Link>
          </div>

          <MobileDrawer
            links={rubeGoldbergLinks}
            drawerOpened={drawerOpened}
            closeDrawer={() => setDrawerOpened(false)}
            drawerRef={drawerRef}
            isRubeGoldberg
          />
          <HamburgerMenu drawerRef={drawerRef} openDrawer={() => setDrawerOpened(true)} />
          <nav className="sm:flex hidden gap-[15px] items-center text-[15px]">
            {rubeGoldbergLinks.map((link) => (
              <Fragment key={link.title}>
                <a href={link.href} className="hover:opacity-70 transition-all">
                  {link.title}
                </a>
                <img src={ellipse} alt="" className="-z-50" loading="lazy" />
              </Fragment>
            ))}
            <LanguageDropdownMenu />
          </nav>
        </div>
      </header>
    )
  }

  const handleSectionClick = (sectionId: string) => {
    setMobileMenuOpen(false)
    setActiveSection(sectionId)
    scrollLockUntilRef.current = Date.now() + 1100
    if (isHomePage) {
      const target = document.getElementById(sectionId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    navigate(`/#${sectionId}`)
  }

  const handleLogoClick = () => {
    setMobileMenuOpen(false)
    if (isHomePage) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const toggleLanguage = (lang: 'ro' | 'en') => {
    if (currentLanguage !== lang) {
      dispatch(setLanguage(lang))
    }
  }

  const headerSurface = isHomePage
    ? scrolled
      ? 'bg-white/90 backdrop-blur-md border-b border-black/[0.08] shadow-[0_6px_24px_rgba(0,0,0,0.06)]'
      : 'bg-[#f6f6f6]/80 backdrop-blur-sm border-b border-transparent'
    : 'bg-white/95 backdrop-blur-md border-b border-black/[0.08]'

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${headerSurface}`}
      >
        <div className="max-w-[1360px] mx-auto h-[76px] md:h-[88px] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={handleLogoClick}
            className="shrink-0 flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-best-red rounded-md"
            aria-label="BEST Chișinău"
          >
            <img
              src={bestChisinauDark}
              alt="BEST Chișinău"
              className="h-[46px] md:h-[58px] w-auto object-contain"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full bg-black/[0.04] border border-black/[0.08] p-1"
          >
            {SECTION_NAV_ITEMS.map((item) => {
              const isActive = isHomePage && activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#111111] text-white'
                      : 'bg-transparent text-[#222222]/75 hover:text-[#111111]'
                  }`}
                >
                  {t(item.labelKey)}
                </button>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center gap-4 shrink-0">
            <div
              className="flex items-center rounded-full border border-black/[0.1] bg-black/[0.03] p-0.5 text-[11px] font-semibold tracking-wide"
              role="group"
              aria-label="Language"
            >
              {(['ro', 'en'] as const).map((lang) => {
                const active = (currentLanguage || 'ro').startsWith(lang)
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => toggleLanguage(lang)}
                    className={`px-2 py-1 rounded-full uppercase transition-colors ${
                      active
                        ? 'bg-[#111111] text-white'
                        : 'text-[#111111]/[0.55] hover:text-[#111111]'
                    }`}
                  >
                    {lang}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => dispatch(setDialogVisibility())}
              className="text-[14px] font-semibold text-[#111111] hover:text-best-red transition-colors px-1 py-1"
            >
              {t('landing.nav.contact')}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-black/[0.15] text-[#111111] bg-white/80 hover:bg-white transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {mobileMenuOpen ? (
                <path
                  d="M4 4L14 14M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <>
                  <path d="M2.5 5H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M2.5 9H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M2.5 13H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 md:hidden bg-[#f6f6f6] text-[#111111] flex flex-col"
          >
            <div className="h-[72px] px-4 sm:px-6 flex items-center justify-between border-b border-black/10">
              <Link to="/" onClick={handleLogoClick} className="flex items-center">
                <img src={bestChisinauDark} alt="BEST Chișinău" className="h-[34px] w-auto" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 rounded-full border border-black/[0.15] flex items-center justify-center"
                aria-label="Close menu"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path
                    d="M4 4L14 14M14 4L4 14"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center px-6 gap-5">
              {SECTION_NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className="text-left text-[34px] font-medium tracking-tight hover:text-best-red transition-colors"
                >
                  {t(item.labelKey)}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  dispatch(setDialogVisibility())
                }}
                className="text-left text-[34px] font-medium tracking-tight text-best-red"
              >
                {t('landing.nav.contact')}
              </button>
            </div>

            <div className="px-6 py-6 border-t border-black/10 flex items-center justify-between">
              <span className="text-[12px] uppercase tracking-widest text-black/[0.45]">
                Language
              </span>
              <div className="flex items-center rounded-full border border-black/[0.15] bg-white p-0.5 text-[12px] font-semibold">
                {(['ro', 'en'] as const).map((lang) => {
                  const active = (currentLanguage || 'ro').startsWith(lang)
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => toggleLanguage(lang)}
                      className={`px-3 py-1 rounded-full uppercase transition-colors ${
                        active ? 'bg-[#111111] text-white' : 'text-black/60'
                      }`}
                    >
                      {lang}
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Header
