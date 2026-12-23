import React, { useState } from 'react'
import { LanguageProvider, useTranslation } from './i18n.jsx'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Projects from './pages/Projects'

function Nav() {
  const { t } = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Desktop vertical nav */}
      <nav className="hidden sm:block group fixed left-6 top-1/2 transform -translate-y-1/2 z-40">
        <div className="bg-gradient-to-b from-primary to-navy text-white transition-[width] duration-300 ease-out motion-reduce:transition-none w-14 group-hover:w-56 rounded-full group-hover:rounded-lg overflow-hidden flex flex-col items-center group-hover:items-start py-3 shadow-lg">
          <div className="flex flex-col gap-2 w-full px-1">
            <Link to="/" className="grid grid-cols-[40px_1fr] items-center w-full h-12 rounded-full group-hover:rounded-md hover:bg-white/5 px-3 overflow-hidden transition-colors duration-200 ease-out">
              <div className="flex items-center justify-center w-12 -ml-3">
                <svg viewBox="0 0 24 24" fill="none" width="16" height="16" xmlns="http://www.w3.org/2000/svg"><path d="M3 11.5L12 4l9 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div className="pl-1 overflow-hidden">
                <span className="inline-block max-w-0 opacity-0 translate-x-1 group-hover:max-w-xs group-hover:opacity-100 group-hover:translate-x-0 transform-gpu transition-[max-width,opacity,transform] duration-300 ease-out whitespace-nowrap">{t('nav.home')}</span>
              </div>
            </Link>

            <Link to="/about" className="grid grid-cols-[40px_1fr] items-center w-full h-12 rounded-full group-hover:rounded-md hover:bg-white/5 px-3 overflow-hidden transition-colors duration-200 ease-out">
              <div className="flex items-center justify-center w-12 -ml-3">
                <svg viewBox="0 0 24 24" fill="none" width="16" height="16" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M6 20c1.333-3.333 4.667-5 6-5s4.667 1.667 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div className="pl-1 overflow-hidden">
                <span className="inline-block max-w-0 opacity-0 translate-x-1 group-hover:max-w-xs group-hover:opacity-100 group-hover:translate-x-0 transform-gpu transition-[max-width,opacity,transform] duration-300 ease-out whitespace-nowrap">{t('nav.about')}</span>
              </div>
            </Link>

            <Link to="/skills" className="grid grid-cols-[40px_1fr] items-center w-full h-12 rounded-full group-hover:rounded-md hover:bg-white/5 px-3 overflow-hidden transition-colors duration-200 ease-out">
              <div className="flex items-center justify-center w-12 -ml-3">
                <svg viewBox="0 0 24 24" fill="none" width="16" height="16" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M8 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </div>
              <div className="pl-1 overflow-hidden">
                <span className="inline-block max-w-0 opacity-0 translate-x-1 group-hover:max-w-xs group-hover:opacity-100 group-hover:translate-x-0 transform-gpu transition-[max-width,opacity,transform] duration-300 ease-out whitespace-nowrap">{t('nav.skills')}</span>
              </div>
            </Link>

            <Link to="/projects" className="grid grid-cols-[40px_1fr] items-center w-full h-12 rounded-full group-hover:rounded-md hover:bg-white/5 px-3 overflow-hidden transition-colors duration-200 ease-out">
              <div className="flex items-center justify-center w-12 -ml-3">
                <svg viewBox="0 0 24 24" fill="none" width="16" height="16" xmlns="http://www.w3.org/2000/svg"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </div>
              <div className="pl-1 overflow-hidden">
                <span className="inline-block max-w-0 opacity-0 translate-x-1 group-hover:max-w-xs group-hover:opacity-100 group-hover:translate-x-0 transform-gpu transition-[max-width,opacity,transform] duration-300 ease-out whitespace-nowrap">{t('nav.projects')}</span>
              </div>
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile hamburger button */}
      <button
        className="sm:hidden fixed left-4 top-4 z-50 p-2 bg-primary text-white rounded-md shadow-lg ring-1 ring-white/20"
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((v) => !v)}
      >
        {mobileOpen ? (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        )}
      </button>

      {/* Mobile drawer + overlay */}
      {mobileOpen && (
        <>
          <div className="sm:hidden fixed inset-0 bg-black/40 z-40" onClick={() => setMobileOpen(false)} />
          <aside className="sm:hidden fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-primary to-navy text-white z-50 p-4 overflow-auto">
            <div className="mt-6">
              <nav className="flex flex-col gap-4">
                <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-2 py-2 rounded hover:bg-white/10">
                  <div className="w-8 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" width="16" height="16" xmlns="http://www.w3.org/2000/svg"><path d="M3 11.5L12 4l9 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span>{t('nav.home')}</span>
                </Link>
                <Link to="/about" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-2 py-2 rounded hover:bg-white/10">
                  <div className="w-8 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" width="16" height="16" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M6 20c1.333-3.333 4.667-5 6-5s4.667 1.667 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span>{t('nav.about')}</span>
                </Link>
                <Link to="/skills" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-2 py-2 rounded hover:bg-white/10">
                  <div className="w-8 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" width="16" height="16" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M8 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </div>
                  <span>{t('nav.skills')}</span>
                </Link>
                <Link to="/projects" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-2 py-2 rounded hover:bg-white/10">
                  <div className="w-8 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" width="16" height="16" xmlns="http://www.w3.org/2000/svg"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </div>
                  <span>{t('nav.projects')}</span>
                </Link>
              </nav>
            </div>
          </aside>
        </>
      )}
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-50 text-gray-800">
        <Nav />
        <div className="flex items-center justify-end p-4">
          <LanguageSwitcher />
        </div>
        <main className="container mx-auto p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}

function LanguageSwitcher() {
  const { lang, setLang } = useTranslation()
  return (
      <div className="flex gap-2 items-center">
      <button className={`px-2 py-1 rounded ${lang === 'en' ? 'bg-primary text-white' : 'bg-white/80 text-sm'}`} onClick={() => setLang('en')}>EN</button>
      <button className={`px-2 py-1 rounded ${lang === 'pt' ? 'bg-primary text-white' : 'bg-white/80 text-sm'}`} onClick={() => setLang('pt')}>PT</button>
      <button className={`px-2 py-1 rounded ${lang === 'es' ? 'bg-primary text-white' : 'bg-white/80 text-sm'}`} onClick={() => setLang('es')}>ES</button>
    </div>
  )
}

function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="text-center p-4 text-sm text-gray-500">
      <a className="text-primary hover:underline" href="https://github.com/ItaloTaveira">{t('footer.github')}</a> · <a className="text-primary hover:underline" href="https://www.linkedin.com/in/ítalo-taveira-205212173/">{t('footer.linkedin')}</a>
    </footer>
  )
}
