import React, { useEffect, useState } from 'react'
import projectsData from '../data/projects.js'
import { useTranslation } from '../i18n.jsx'

export default function Projects() {
  const { t, lang } = useTranslation()
  const [projects, setProjects] = useState(projectsData)

  useEffect(() => {
    setProjects(projectsData)
  }, [])

  const copyUrl = async (url) => {
    try {
      await navigator.clipboard.writeText(url)
      alert(t('projects.copySuccess'))
    } catch (e) {
      alert(t('projects.copyFail'))
    }
  }

  return (
    <section className="py-8">
      <h2 className="text-3xl font-bold mb-4">{t('projects.title')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.length === 0 && <div className="text-gray-500">{t('projects.noProjects')}</div>}
        {projects.map(p => (
          <div key={p.id} className="p-4 bg-white rounded shadow-sm hover:shadow-md">
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{typeof p.description === 'object' ? (p.description[lang] || p.description.en) : p.description}</p>
            {(p.previewUrl || p.url) && (
              <div className="mt-3 relative w-full h-64 rounded border overflow-hidden bg-gray-100">
                <iframe
                  src={p.previewUrl || p.url}
                  title={`Preview ${p.name}`}
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ pointerEvents: 'none' }}
                />
              </div>
            )}
            <div className="mt-3 flex gap-2">
              {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="px-4 py-2 bg-primary text-white rounded">{t('projects.openProject')}</a>}
              {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="px-4 py-2 border rounded">GitHub</a>}
              {p.url && <button onClick={() => copyUrl(p.url)} className="px-4 py-2 border rounded">{t('projects.copyLink')}</button>}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
