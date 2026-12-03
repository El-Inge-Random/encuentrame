'use client'

import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix default marker icons in Next.js (mismo patrón que BusinessMap)
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})
L.Marker.prototype.options.icon = DefaultIcon

// Centra por defecto en Tierra Blanca, Veracruz.
const DEFAULT_CENTER: [number, number] = [18.4550, -96.3550]

/** Recentra el mapa cuando cambian las coordenadas externamente (geocodificación). */
function Recenter({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap()
  useEffect(() => {
    map.setView([lat, lng], 16)
  }, [lat, lng, map])
  return null
}

interface LocationPickerProps {
  lat?: number | null
  lng?: number | null
  onLocationChange: (lat: number, lng: number) => void
}

export default function LocationPicker({ lat, lng, onLocationChange }: LocationPickerProps) {
  const initial: [number, number] =
    lat != null && lng != null ? [lat, lng] : DEFAULT_CENTER
  const [position, setPosition] = useState<[number, number]>(initial)
  const external = lat != null && lng != null ? [lat, lng] : null

  // Sincroniza el pin con coordenadas nuevas que llegan desde fuera
  // (resultado de geocodificación). El arrastre no dispara esto porque
  // onLocationChange ya actualizó al padre con los mismos valores.
  const lastExternal = useRef<string>(`${initial[0]},${initial[1]}`)
  useEffect(() => {
    if (!external) return
    const key = `${external[0]},${external[1]}`
    if (key !== lastExternal.current) {
      lastExternal.current = key
      setPosition(external as [number, number])
    }
  }, [external])

  function handleDragEnd(e: L.DragEndEvent) {
    const marker = e.target as L.Marker
    const { lat: mLat, lng: mLng } = marker.getLatLng()
    setPosition([mLat, mLng])
    onLocationChange(mLat, mLng)
  }

  return (
    <div>
      <p className="text-sm text-gray-600 mb-2">
        Arrastra el pin para ajustar la ubicación exacta de tu negocio
      </p>
      <MapContainer
        center={initial}
        zoom={lat != null && lng != null ? 16 : 13}
        style={{ height: '300px', width: '100%', borderRadius: '12px' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} draggable eventHandlers={{ dragend: handleDragEnd }} />
        {external && <Recenter lat={external[0]} lng={external[1]} />}
      </MapContainer>
    </div>
  )
}
