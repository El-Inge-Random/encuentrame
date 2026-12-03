'use client'

import dynamic from 'next/dynamic'

const LocationPicker = dynamic(() => import('./LocationPicker'), { ssr: false })

interface LocationPickerWrapperProps {
  lat?: number | null
  lng?: number | null
  onLocationChange: (lat: number, lng: number) => void
}

export default function LocationPickerWrapper({ lat, lng, onLocationChange }: LocationPickerWrapperProps) {
  return <LocationPicker lat={lat} lng={lng} onLocationChange={onLocationChange} />
}
