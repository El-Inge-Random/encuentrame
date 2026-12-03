'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { createBusiness, updateBusiness } from '@/app/actions/business'
import { geocodeAddress } from '@/app/actions/geocode'
import { createClient } from '@/lib/supabase/client'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import LocationPickerWrapper from '@/components/map/LocationPickerWrapper'
import type { Business, Category } from '@/types'

interface BusinessFormProps {
  business: Business | null
  categories: Category[]
  /**
   * En modo solo lectura (negocio existente aún no aprobado) se deshabilitan
   * los campos y el botón de guardar. En creación nunca aplica.
   */
  readOnly?: boolean
}

export default function BusinessForm({ business, categories, readOnly = false }: BusinessFormProps) {
  // La creación de un negocio nuevo siempre está permitida; readOnly solo
  // aplica cuando ya existe un negocio (edición).
  const isLocked = readOnly && business !== null
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(business?.cover_image ?? null)

  // Ubicación en el mapa: opcional. Si el negocio ya tiene coordenadas
  // (edición) se muestra el mapa directamente con el pin en esa posición.
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    business?.lat != null && business?.lng != null
      ? { lat: business.lat, lng: business.lng }
      : null,
  )
  const [mapVisible, setMapVisible] = useState(
    business?.lat != null && business?.lng != null,
  )
  const [geoLoading, setGeoLoading] = useState(false)
  const [geoMessage, setGeoMessage] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  // Liberar el object URL del preview cuando cambie o al desmontar, para
  // evitar fugas de memoria (solo aplica a los blobs de archivos locales).
  useEffect(() => {
    return () => {
      if (preview?.startsWith('blob:')) URL.revokeObjectURL(preview)
    }
  }, [preview])

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setError('')
    const f = e.target.files?.[0]
    if (!f) return
    if (!f.type.startsWith('image/')) {
      setError('El archivo debe ser una imagen.')
      e.target.value = ''
      return
    }
    if (f.size > 5 * 1024 * 1024) {
      setError('La imagen no debe superar los 5 MB.')
      e.target.value = ''
      return
    }
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  async function handleGeocode() {
    const form = formRef.current
    if (!form) return
    const address = (form.elements.namedItem('address') as HTMLInputElement)?.value?.trim() ?? ''
    const city = (form.elements.namedItem('city') as HTMLInputElement)?.value?.trim() ?? ''
    const state = (form.elements.namedItem('state') as HTMLInputElement)?.value?.trim() ?? ''
    if (!address) return

    setGeoLoading(true)
    setGeoMessage('')
    const result = await geocodeAddress(address, city, state)
    setGeoLoading(false)
    setMapVisible(true)

    if (result) {
      setCoords(result)
    } else {
      // Sin resultado: mostramos el mapa igualmente (centrado en Tierra
      // Blanca) para que el dueño marque la ubicación con el pin.
      setGeoMessage('No encontramos esa dirección. Usa el pin para marcarla manualmente.')
    }
  }

  async function handleSubmit(rawFormData: FormData) {
    setLoading(true)
    setError('')

    // Si hay archivo nuevo lo subimos al bucket desde el cliente y mandamos
    // la public URL a la server action; si no, conservamos la portada actual.
    let coverImageUrl = business?.cover_image ?? null

    if (file) {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        setError('Debes iniciar sesión para subir una imagen.')
        setLoading(false)
        return
      }
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
      const path = `${user.id}/${crypto.randomUUID()}.${ext}`
      const { error: uploadError } = await supabase
        .storage
        .from('business-images')
        .upload(path, file, { upsert: false, contentType: file.type })
      if (uploadError) {
        setError('No se pudo subir la imagen: ' + uploadError.message)
        setLoading(false)
        return
      }
      const { data: pub } = supabase.storage.from('business-images').getPublicUrl(path)
      coverImageUrl = pub.publicUrl
    }

    // IMPORTANTE: construimos un FormData SOLO con campos de texto. El input
    // de archivo (cover_image_file) NO debe viajar al server action, o el body
    // excede el límite de 1 MB de Server Actions. El archivo ya se subió al
    // Storage arriba; aquí solo mandamos su URL.
    const payload = new FormData()
    for (const key of ['name', 'description', 'category_id', 'address', 'city', 'state', 'phone', 'whatsapp', 'website', 'facebook', 'instagram']) {
      payload.set(key, (rawFormData.get(key) as string) ?? '')
    }
    // Coordenadas opcionales: solo viajan si existen (geocodificación o pin).
    const latRaw = (rawFormData.get('lat') as string)?.trim()
    const lngRaw = (rawFormData.get('lng') as string)?.trim()
    if (latRaw) payload.set('lat', latRaw)
    if (lngRaw) payload.set('lng', lngRaw)
    payload.set('cover_image', coverImageUrl ?? '')
    const ref = rawFormData.get('ref')
    if (ref) payload.set('ref', ref as string)

    // createBusiness/updateBusiness redirigen en caso de éxito; si regresan
    // un objeto es porque hubo un error que debemos mostrar.
    const result = business
      ? await updateBusiness(business.id, payload)
      : await createBusiness(payload)
    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <form ref={formRef} action={handleSubmit} className="space-y-5">
      <div>
        <Label htmlFor="name">Nombre del negocio *</Label>
        <Input id="name" name="name" required className="mt-1" defaultValue={business?.name} disabled={isLocked} />
      </div>
      <div>
        <Label htmlFor="description">Descripción</Label>
        <textarea
          id="description"
          name="description"
          rows={3}
          className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          defaultValue={business?.description || ''}
          placeholder="Describe tu negocio..."
          disabled={isLocked}
        />
      </div>
      <div>
        <Label htmlFor="cover_image">Imagen de portada</Label>
        {preview && (
          <div className="relative mt-2 h-40 w-full overflow-hidden rounded-lg border border-input">
            <Image src={preview} alt="Vista previa de portada" fill className="object-cover" unoptimized />
          </div>
        )}
        <input
          id="cover_image"
          name="cover_image_file"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={isLocked}
          className="mt-2 block w-full text-sm text-gray-600 file:mr-4 file:rounded-md file:border-0 file:bg-purple-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-brand hover:file:bg-purple-100"
        />
        <p className="mt-1 text-xs text-gray-400">JPG o PNG, máximo 5 MB.</p>
      </div>
      <div>
        <Label htmlFor="category_id">Categoría</Label>
        <select
          id="category_id"
          name="category_id"
          className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          defaultValue={business?.category_id?.toString() || ''}
          disabled={isLocked}
        >
          <option value="">Seleccionar categoría</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="address">Dirección *</Label>
        <div className="mt-1 flex gap-2">
          <Input id="address" name="address" defaultValue={business?.address || ''} placeholder="Calle, colonia..." disabled={isLocked} className="flex-1" />
          <Button
            type="button"
            variant="outline"
            onClick={handleGeocode}
            disabled={isLocked || geoLoading}
            className="shrink-0 border-brand/30 text-brand hover:bg-brand/5"
          >
            {geoLoading ? 'Buscando...' : 'Buscar en el mapa'}
          </Button>
        </div>
        {geoMessage && (
          <p className="mt-1 text-xs text-amber-700">{geoMessage}</p>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="city">Ciudad *</Label>
          <Input id="city" name="city" required className="mt-1" defaultValue={business?.city || ''} placeholder="Ej. Tierra Blanca" disabled={isLocked} />
        </div>
        <div>
          <Label htmlFor="state">Estado</Label>
          <Input id="state" name="state" className="mt-1" defaultValue={business?.state || ''} placeholder="Ej. Veracruz" disabled={isLocked} />
        </div>
      </div>
      {!isLocked && mapVisible && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">Ubicación en el mapa (opcional)</p>
          <LocationPickerWrapper
            lat={coords?.lat ?? null}
            lng={coords?.lng ?? null}
            onLocationChange={(lat, lng) => setCoords({ lat, lng })}
          />
          {coords && (
            <p className="mt-2 text-xs text-gray-500">
              Coordenadas que se guardarán: {coords.lat.toFixed(7)}, {coords.lng.toFixed(7)}
            </p>
          )}
          <input type="hidden" name="lat" value={coords ? String(coords.lat) : ''} />
          <input type="hidden" name="lng" value={coords ? String(coords.lng) : ''} />
        </div>
      )}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="phone">Teléfono</Label>
          <Input id="phone" name="phone" type="tel" inputMode="numeric" className="mt-1" defaultValue={business?.phone || ''} placeholder="2727..." disabled={isLocked} />
        </div>
        <div>
          <Label htmlFor="whatsapp">WhatsApp (con código país)</Label>
          <Input id="whatsapp" name="whatsapp" type="tel" inputMode="numeric" className="mt-1" defaultValue={business?.whatsapp || ''} placeholder="527227..." disabled={isLocked} />
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-gray-700 mb-1">Presencia digital (opcional)</p>
        <div className="space-y-3">
          <div>
            <Label htmlFor="website">Sitio web</Label>
            <Input id="website" name="website" className="mt-1" defaultValue={business?.website || ''} placeholder="https://minegocio.com" disabled={isLocked} />
          </div>
          <div>
            <Label htmlFor="facebook">Facebook</Label>
            <Input id="facebook" name="facebook" className="mt-1" defaultValue={business?.facebook || ''} placeholder="https://facebook.com/minegocio" disabled={isLocked} />
          </div>
          <div>
            <Label htmlFor="instagram">Instagram</Label>
            <Input id="instagram" name="instagram" className="mt-1" defaultValue={business?.instagram || ''} placeholder="@minegocio o https://instagram.com/minegocio" disabled={isLocked} />
          </div>
        </div>
      </div>
      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
          {error}
        </p>
      )}
      <Button type="submit" className="w-full bg-brand hover:bg-brand-hover" disabled={loading || isLocked}>
        {loading ? 'Guardando...' : business ? 'Guardar cambios' : 'Registrar negocio'}
      </Button>
    </form>
  )
}
