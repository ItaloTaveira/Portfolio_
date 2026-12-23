import React from 'react'
import { useTranslation } from '../i18n.jsx'

export default function Modal({ open, onClose, title, children }) {
  if (!open) return null
  const { t } = useTranslation()

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded max-w-lg w-full p-6 mx-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button className="text-gray-500" onClick={onClose} aria-label={t('common.close')}>×</button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  )
}
