import React, { useEffect, useState } from 'react'
import SkillCard from '../components/SkillCard'
import { useTranslation } from '../i18n.jsx'
import skillsData from '../data/skills.js'

export default function Skills() {
  const { t } = useTranslation()
  const [skills, setSkills] = useState(skillsData)
  const [q, setQ] = useState('')

  useEffect(() => {
    // Caso no futuro queira sincronizar de outra fonte, manter hook.
    setSkills(skillsData)
  }, [])

  const filtered = skills.filter(s => {
    if (!q) return true
    const qq = q.toLowerCase()
    return (
      s.name.toLowerCase().includes(qq) ||
      (s.level || '').toLowerCase().includes(qq) ||
      (s.category || '').toLowerCase().includes(qq)
    )
  })

  const order = ['frontend', 'backend', 'devops']
  const grouped = order
    .map(cat => ({
      key: cat,
      label: t(`skills.categories.${cat}`),
      items: filtered.filter(s => (s.category || 'misc') === cat)
    }))
    .filter(group => group.items.length > 0)

  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-3xl font-bold">{t('skills.title')}</h2>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('skills.searchPlaceholder')}
          className="p-2 border rounded-md text-sm"
        />
      </div>

      {skills.length === 0 && (
        <div className="text-gray-500">{t('skills.noData')}</div>
      )}

      {grouped.map(group => (
        <div key={group.key} className="mt-6">
          <h3 className="text-xl font-semibold mb-2">{group.label}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {group.items.map(s => (
              <SkillCard key={s.id} name={s.name} level={s.level} />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
