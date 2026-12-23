import React, { useEffect, useState } from 'react'
import mePhoto from '../assets/me.jpg'
import { useTranslation } from '../i18n.jsx'
import { Link } from 'react-router-dom'

export default function Home() {
  const { t } = useTranslation()
  const roles = t('home.roles')
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIdx((i) => (i + 1) % roles.length), 2500)
    return () => clearInterval(timer)
  }, [roles.length])

  return (
    <section className="text-center py-12">
      <h2 className="text-4xl font-extrabold mb-4">{t('home.greeting')}</h2>
      <div className="mx-auto mb-4 w-60 h-60 rounded-lg overflow-hidden ring-1 ring-black/10 shadow-md bg-white">
        <img src={mePhoto} alt="Ítalo Taveira" className="w-full h-full object-cover object-top" loading="lazy" />
      </div>
      <p className="max-w-2xl mx-auto text-lg text-gray-600">{roles[idx]} — {t('home.welcome')}</p>
      <div className="mt-8 space-x-3">
        <Link className="inline-block px-6 py-3 bg-primary text-white rounded-md hover:scale-105 transform transition" to="/projects">{t('home.viewProjects')}</Link>
        <Link className="inline-block px-6 py-3 border border-primary text-primary rounded-md hover:bg-primary/10 transition" to="/about">{t('home.about')}</Link>
      </div>
    </section>
  )
}

