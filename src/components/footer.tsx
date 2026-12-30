import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import bestChisinau from '../assets/best-chisinau.webp'
import facebook from '../assets/footer/Facebook.svg'
import instagram from '../assets/footer/Instagram.svg'
import linkedin from '../assets/footer/LinkedIn.svg'
import { BEST_EU_URL, CONTACT_EMAIL, SOCIAL_LINKS } from '../pages/landing-page/data'

const Footer = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const isRubeGoldbergPage = pathname === '/rube-goldberg'
  const isHomePage = pathname === '/'

  if (isRubeGoldbergPage) {
    const columns = [
      {
        heading: 'Explore',
        links: [
          { title: 'Home', to: '/' },
          { title: 'About us', to: '/about-us' },
          { title: 'Curs de Vară', to: '/curs-de-vara' },
          { title: 'Hackathon', to: '/hackathon' }
        ]
      },
      {
        heading: 'Activities',
        links: [
          { title: 'Rube Goldberg', to: '/rube-goldberg' },
          { title: 'BEST Talks', to: '/best-talks' },
          { title: 'Recrutări', to: '/recrutari' },
          { title: 'Evenimente Interne', to: '/evenimente-interne' }
        ]
      },
      {
        heading: 'Legal',
        links: [
          { title: 'Privacy Policy', to: '/privacy-policy' },
          { title: 'Usage Manual', to: '/usage-manual' }
        ]
      }
    ]

    const socials = [
      {
        alt: 'Facebook',
        imageSrc: facebook,
        to: 'https://www.facebook.com/BEST.Chisinau/'
      },
      {
        alt: 'Instagram',
        imageSrc: instagram,
        to: 'https://www.instagram.com/best_chisinau/?hl=en'
      },
      {
        alt: 'LinkedIn',
        imageSrc: linkedin,
        to: 'https://www.linkedin.com/company/best-chisinau/posts/?feedView=all'
      }
    ]

    return (
      <footer className="border-t border-white/10 text-white transform-gpu mt-0 bg-[#0a2f50]">
        <div className="max-w-[1400px] mx-auto xl:px-[75px] px-[18px] pt-[60px] pb-[30px]">
          <div className="flex md:flex-row flex-col justify-between gap-[50px]">
            <div className="max-w-[360px]">
              <Link to="/">
                <img
                  src={bestChisinau}
                  alt="BEST Chisinau"
                  className="w-[200px] opacity-80"
                  loading="lazy"
                />
              </Link>
              <p className="mt-[20px] text-[15px] leading-relaxed text-white/60">
                {t(
                  'Board of European Students of Technology — Chișinău. Empowering students through non-formal education, events and opportunities.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-[40px] gap-y-[30px]">
              {columns.map((column) => (
                <nav key={column.heading} className="flex flex-col gap-[14px]">
                  <h3 className="text-[13px] uppercase tracking-wider text-white/40 font-medium">
                    {t(column.heading)}
                  </h3>
                  {column.links.map((link) => (
                    <Link
                      key={link.title}
                      to={link.to}
                      className="text-[15px] text-white/80 hover:text-white transition-colors w-fit"
                    >
                      {t(link.title)}
                    </Link>
                  ))}
                </nav>
              ))}
            </div>
          </div>

          <div className="mt-[50px] pt-[24px] border-t border-white/10 flex md:flex-row flex-col-reverse justify-between items-center gap-[20px]">
            <p className="text-[13px] text-white/40 text-center">
              © {new Date().getFullYear()} BEST Chișinău. {t('All rights reserved.')}
              <span className="block mt-[4px]">Charity ID: 1012620006808</span>
              <span className="block mt-[4px] not-italic">
                str. Studenţilor 7, bloc 3, cabinet 213
              </span>
            </p>

            <div className="flex gap-[24px]">
              {socials.map((social) => (
                <a
                  key={social.alt}
                  href={social.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-[22px] h-[22px] opacity-70 hover:opacity-100 transition-opacity"
                >
                  <img src={social.imageSrc} alt={social.alt} loading="lazy" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    )
  }

  const navItems = [
    { id: 'evenimente', labelKey: 'landing.footer.nav.events' },
    { id: 'despre-noi', labelKey: 'landing.footer.nav.about' },
    { id: 'consiliul', labelKey: 'landing.footer.nav.board' },
    { id: 'departamente', labelKey: 'landing.footer.nav.departments' }
  ]

  const configuredSocials = SOCIAL_LINKS.filter((item) => item.url.trim().length > 0)

  const handleNavClick = (sectionId: string) => {
    if (isHomePage) {
      const target = document.getElementById(sectionId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    navigate(`/#${sectionId}`)
  }

  return (
    <footer className="bg-best-ink text-white border-t border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.9fr_1.1fr_1.25fr] gap-10 lg:gap-8">
          <div>
            <Link
              to="/"
              onClick={() => isHomePage && window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-block text-[22px] sm:text-[24px] tracking-[-0.03em] leading-none"
            >
              <span className="font-bold text-best-red">BEST</span>{' '}
              <span className="font-semibold text-white">Chișinău</span>
            </Link>
            <p className="mt-4 text-[13px] leading-relaxed text-white/[0.45] max-w-[230px]">
              {t('landing.footer.tagline1')}
              <br />
              {t('landing.footer.tagline2')}
            </p>
          </div>

          <nav aria-label={t('landing.footer.navigationHeading')}>
            <h3 className="text-[11px] uppercase tracking-[0.14em] text-white/[0.35] font-medium mb-4">
              {t('landing.footer.navigationHeading')}
            </h3>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className="text-[13px] text-white/75 hover:text-white transition-colors"
                  >
                    {t(item.labelKey)}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.14em] text-white/[0.35] font-medium mb-4">
              {t('landing.footer.addressHeading')}
            </h3>
            <address className="not-italic text-[13px] leading-relaxed text-white/70">
              {t('landing.footer.addressLine1')}
              <br />
              {t('landing.footer.addressLine2')}
            </address>
            {CONTACT_EMAIL.trim() && (
              <a
                href={`mailto:${CONTACT_EMAIL.trim()}`}
                className="mt-3 inline-block text-[13px] text-white/80 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors break-all"
              >
                {CONTACT_EMAIL.trim()}
              </a>
            )}
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.14em] text-white/[0.35] font-medium mb-4">
              {t('landing.footer.socialHeading')}
            </h3>
            <div className="flex flex-wrap gap-2">
              {configuredSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.15] bg-white/[0.03] px-3.5 py-1.5 text-[12px] text-white/75 hover:text-white hover:border-white/[0.35] hover:bg-white/[0.08] transition-all"
                >
                  <span>{social.label}</span>
                  <span aria-hidden="true" className="text-white/[0.45] text-[11px]">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[12px] text-white/[0.35]">{t('landing.footer.copyright')}</p>
          <a
            href={BEST_EU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[12px] text-white/50 hover:text-white transition-colors"
          >
            <span>{t('landing.footer.bestInternational')}</span>
            <span aria-hidden="true" className="text-[11px]">
              ↗
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
