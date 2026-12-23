import React, { useEffect, useState } from 'react'

const levelToPercent = (level) => {
  if (!level) return 0
  const l = level.toLowerCase()
  if (l.includes('%')) return parseInt(l)
  if (l.includes('beginner') || l.includes('inic')) return 20
  if (l.includes('junior')) return 40
  if (l.includes('inter') || l.includes('médio') || l.includes('intermedi')) return 60
  if (l.includes('avan') || l.includes('advanced')) return 80
  if (l.includes('expert') || l.includes('senior')) return 100
  return 50
}

export default function SkillCard({ name, level }) {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const pct = levelToPercent(level)
    const t = setTimeout(() => setWidth(pct), 120)
    return () => clearTimeout(t)
  }, [level])

  return (
    <div className="p-4 bg-white rounded shadow-sm">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold">{name}</h3>
        <span className="text-sm text-gray-500">{level}</span>
      </div>
      <div className="w-full bg-gray-200 h-3 rounded overflow-hidden">
        <div
          className="h-3 bg-gradient-to-r from-primary to-navy rounded"
          style={{ width: `${width}%`, transition: 'width 800ms ease' }}
        />
      </div>
    </div>
  )
}
