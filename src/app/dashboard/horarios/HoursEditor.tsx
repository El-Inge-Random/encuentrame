'use client'

import { useState } from 'react'
import { getDayName } from '@/lib/utils/business'
import { saveBusinessHours } from '@/app/actions/hours'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { BusinessHours } from '@/types'

interface HoursEditorProps {
  businessId: string
  initialHours: BusinessHours[]
}

const DEFAULT_HOURS = Array.from({ length: 7 }, (_, i) => ({
  day_of_week: i,
  opens_at: '09:00',
  closes_at: '18:00',
  is_closed: i === 0,
}))

export default function HoursEditor({ businessId, initialHours }: HoursEditorProps) {
  // Fusiona los horarios guardados con los 7 días por defecto.
  const [hours, setHours] = useState(() =>
    initialHours.length > 0
      ? DEFAULT_HOURS.map(def => {
          const found = initialHours.find(h => h.day_of_week === def.day_of_week)
          return found ? { ...def, ...found } : def
        })
      : DEFAULT_HOURS
  )
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const update = (day: number, field: string, value: string | boolean) => {
    setHours(prev => prev.map(h => h.day_of_week === day ? { ...h, [field]: value } : h))
  }

  const handleSave = async () => {
    if (!businessId) return setMessage('Primero registra tu negocio.')

    // Validar que la hora de cierre sea posterior a la de apertura.
    const invalid = hours.filter(
      h => !h.is_closed && h.opens_at && h.closes_at && h.opens_at >= h.closes_at
    )
    if (invalid.length > 0) {
      const days = invalid.map(h => getDayName(h.day_of_week)).join(', ')
      return setMessage(`Error: La hora de cierre debe ser posterior a la de apertura en: ${days}.`)
    }

    setSaving(true)
    const result = await saveBusinessHours(businessId, hours)
    setSaving(false)
    setMessage(result.error ? `Error: ${result.error}` : '¡Horarios guardados!')
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="space-y-4">
        {hours.map(h => (
          <div key={h.day_of_week} className="flex items-center gap-4 flex-wrap">
            <span className="w-28 text-sm font-medium text-gray-700">{getDayName(h.day_of_week)}</span>
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={h.is_closed}
                onChange={e => update(h.day_of_week, 'is_closed', e.target.checked)}
                className="rounded"
              />
              Cerrado
            </label>
            {!h.is_closed && (
              <>
                <Input
                  type="time"
                  value={h.opens_at ?? '09:00'}
                  onChange={e => update(h.day_of_week, 'opens_at', e.target.value)}
                  className="w-32"
                />
                <span className="text-gray-400 text-sm">a</span>
                <Input
                  type="time"
                  value={h.closes_at ?? '18:00'}
                  onChange={e => update(h.day_of_week, 'closes_at', e.target.value)}
                  className="w-32"
                />
              </>
            )}
          </div>
        ))}
      </div>
      {message && (
        <p className={`mt-4 text-sm ${message.startsWith('Error') ? 'text-red-500' : 'text-green-600'}`}>
          {message}
        </p>
      )}
      <Button
        onClick={handleSave}
        disabled={saving}
        className="mt-6 w-full bg-brand hover:bg-brand-hover"
      >
        {saving ? 'Guardando...' : 'Guardar horarios'}
      </Button>
    </div>
  )
}
