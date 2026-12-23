import React from 'react'
import { useTranslation } from '../i18n.jsx'

export default function About() {
  const { t } = useTranslation()
  return (
    <section className="py-8">
      <h2 className="text-3xl font-bold mb-4">{t('about.title')}</h2>
      <p className="text-gray-600">{t('about.body')}</p>
    </section>
  )
}
