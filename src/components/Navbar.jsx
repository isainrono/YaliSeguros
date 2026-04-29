import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'

const navLinks = [
  { key: 'home', to: '/' },
  { key: 'services', to: '/servicios' },
  { key: 'about', to: '/sobre-mi' },
  { key: 'insurers', to: '/#aseguradoras' },
  { key: 'contact', to: '/contacto' },
]

export default function Navbar() {
  const { t } = useTranslation()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/'
    return location.pathname.startsWith(to)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/98 backdrop-blur-md shadow-[0_2px_20px_rgba(0,32,69,0.08)] border-b border-slate-100'
          : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-gold-medium font-serif font-bold text-lg">Y</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif font-bold text-primary text-lg tracking-tight">
                Yali Seguros
              </span>
              <span className="text-[10px] text-text-light font-sans tracking-widest uppercase">
                Correduría Independiente
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) =>
              link.to.includes('#') ? (
                <a
                  key={link.key}
                  href={link.to}
                  className={`nav-link text-sm ${isActive(link.to) ? 'nav-link-active' : ''}`}
                >
                  {t(`nav.${link.key}`)}
                </a>
              ) : (
                <Link
                  key={link.key}
                  to={link.to}
                  className={`nav-link text-sm ${isActive(link.to) ? 'nav-link-active' : ''}`}
                >
                  {t(`nav.${link.key}`)}
                </Link>
              )
            )}
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher />
            <Link
              to="/portal"
              className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-primary-light transition-all duration-200 active:scale-95 shadow-card"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {t('nav.portal')}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-primary hover:bg-slate-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-screen border-t border-slate-100 bg-white' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-4 space-y-1">
          {navLinks.map((link) =>
            link.to.includes('#') ? (
              <a
                key={link.key}
                href={link.to}
                className="block px-4 py-3 text-slate-700 hover:text-primary hover:bg-surface rounded-lg font-medium transition-colors"
              >
                {t(`nav.${link.key}`)}
              </a>
            ) : (
              <Link
                key={link.key}
                to={link.to}
                className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive(link.to)
                    ? 'text-primary bg-primary/5 font-semibold'
                    : 'text-slate-700 hover:text-primary hover:bg-surface'
                }`}
              >
                {t(`nav.${link.key}`)}
              </Link>
            )
          )}
          <Link
            to="/portal"
            className="flex items-center gap-2 mx-4 mt-3 bg-primary text-white px-5 py-3 rounded-lg font-semibold justify-center"
          >
            {t('nav.portal')}
          </Link>
          <div className="pt-2">
            <LanguageSwitcher mobile />
          </div>
        </div>
      </div>
    </nav>
  )
}
