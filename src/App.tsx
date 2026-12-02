import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Globe2, Menu, X } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router'
import { company, navItems, services, type Locale } from './content'
import { Home } from './Home'
import { AboutPage, ContactPage, NotFoundPage, ProcessPage, ProjectPage, ServicePage, ServicesPage, WorkPage } from './Pages'
import { QuotePage } from './Quote'
import { getRouteMeta, localeForPath, pathInLocale } from './seo'
import { siteCopy } from './siteCopy'

const languageKey = 'awd-language'

function Brand({ locale }: { locale: Locale }) {
  return (
    <Link className="brand" to={`/${locale}`} aria-label={locale === 'ar' ? 'عدن ويب ديزاين — الرئيسية' : 'Aden Web Design home'}>
      <img src="/assets/awd-logo.jpg" width="709" height="709" alt="" />
    </Link>
  )
}

function Header({ locale }: { locale: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const { pathname, search } = useLocation()
  const copy = siteCopy[locale]
  const otherLocale = locale === 'ar' ? 'en' : 'ar'

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    document.querySelector<HTMLAnchorElement>('#site-nav a')?.focus()
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand locale={locale} />
        <nav id="site-nav" className={`header-nav${menuOpen ? ' is-open' : ''}`} aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}>
          {navItems.map((item) => (
            <NavLink onClick={() => setMenuOpen(false)} key={item.slug} to={`/${locale}/${item.slug}`}>{item.label[locale]}</NavLink>
          ))}
          <Link className="button button--accent mobile-nav-cta" onClick={() => setMenuOpen(false)} to={`/${locale}/quote`}>{copy.start}</Link>
        </nav>
        <div className="header-actions">
          <Link className="locale-link" to={pathInLocale(pathname, otherLocale) + search}>
            <Globe2 size={17} aria-hidden="true" />
            <span lang={otherLocale}>{copy.lang}</span><span className="sr-only"> — {copy.langLabel}</span>
          </Link>
          <Link className="button button--accent header-cta" to={`/${locale}/quote`}>{copy.start}</Link>
          <button
            ref={menuButton}
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((previous) => !previous)}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Footer({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div>
            <Brand locale={locale} />
            <p className="footer-location">{company.location[locale]}</p>
          </div>
          <div className="footer-links">
            <h2>{copy.footerStudio}</h2>
            {navItems.map((item) => (
              <Link key={item.slug} to={`/${locale}/${item.slug}`}>{item.label[locale]}</Link>
            ))}
          </div>
          <div className="footer-links">
            <h2>{copy.services}</h2>
            {services.slice(0, 4).map((service) => (
              <Link key={service.slug} to={`/${locale}/services/${service.slug}`}>{service.title[locale]}</Link>
            ))}
          </div>
          <div className="footer-links">
            <h2>{copy.contact}</h2>
            {company.email && <a href={`mailto:${company.email}`} dir="ltr">{company.email}</a>}
            {company.phone && <a href={`tel:${company.phone.replaceAll(' ', '')}`} dir="ltr">{company.phone}</a>}
            {company.whatsapp && <a href={company.whatsapp} target="_blank" rel="noopener noreferrer">{locale === 'ar' ? 'واتساب' : 'WhatsApp'}</a>}
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getUTCFullYear()} {locale === 'ar' ? 'عدن ويب ديزاين' : 'Aden Web Design'}. {copy.rights}</p>
        </div>
      </div>
    </footer>
  )
}

function usePageTransition(locale: Locale) {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()
  const lastPath = useRef(pathname)

  useLayoutEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
  }, [locale])

  useEffect(() => {
    const meta = getRouteMeta(pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description)
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', locale === 'ar' ? 'ar_YE' : 'en_US')
    document.querySelector('meta[property="og:locale:alternate"]')?.setAttribute('content', locale === 'ar' ? 'en_US' : 'ar_YE')

    try {
      if (pathname === '/' && localStorage.getItem(languageKey) === 'en') {
        navigate('/en', { replace: true })
        return
      }
      if (/^\/(ar|en)(\/|$)/.test(pathname)) localStorage.setItem(languageKey, locale)
    } catch {
      // Browsing still works when storage is unavailable.
    }

    if (lastPath.current !== pathname) {
      lastPath.current = pathname
      if (!hash) {
        window.scrollTo({ top: 0, behavior: 'instant' })
        document.getElementById('main-content')?.focus({ preventScroll: true })
      }
    }
  }, [hash, locale, navigate, pathname])
}

export function App() {
  const { pathname } = useLocation()
  const locale = localeForPath(pathname)
  usePageTransition(locale)

  return (
    <>
      <a className="skip-link" href="#main-content">{siteCopy[locale].skip}</a>
      <Header locale={locale} />
      <main id="main-content" key={pathInLocale(pathname, 'ar')} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home locale={locale} />} />
          <Route path={`/${locale}`}>
            <Route index element={<Home locale={locale} />} />
            <Route path="about" element={<AboutPage locale={locale} />} />
            <Route path="services" element={<ServicesPage locale={locale} />} />
            <Route path="services/:slug" element={<ServicePage locale={locale} />} />
            <Route path="work" element={<WorkPage locale={locale} />} />
            <Route path="work/:slug" element={<ProjectPage locale={locale} />} />
            <Route path="process" element={<ProcessPage locale={locale} />} />
            <Route path="quote" element={<QuotePage locale={locale} />} />
            <Route path="contact" element={<ContactPage locale={locale} />} />
          </Route>
          <Route path="*" element={<NotFoundPage locale={locale} />} />
        </Routes>
      </main>
      <Footer locale={locale} />
    </>
  )
}
