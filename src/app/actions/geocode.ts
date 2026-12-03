'use server'

/**
 * Geocodificación con Nominatim (OpenStreetMap).
 * Retorna null si no encuentra resultados o si falla la red — el pin
 * arrastrable del formulario suple la ubicación manualmente.
 */
export async function geocodeAddress(
  address: string,
  city: string,
  state: string,
): Promise<{ lat: number; lng: number } | null> {
  const query = [address, city, state, 'México'].filter(Boolean).join(', ')
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`

  try {
    const res = await fetch(url, {
      headers: {
        // Nominatim exige un User-Agent identificable.
        'User-Agent': 'Encuentrame/1.0 (encuentrame-xi.vercel.app)',
      },
      // No cachear resultados de geocodificación.
      cache: 'no-store',
    })
    if (!res.ok) return null

    const data = (await res.json()) as { lat: string; lon: string }[]
    if (!Array.isArray(data) || data.length === 0) return null

    const lat = parseFloat(data[0].lat)
    const lng = parseFloat(data[0].lon)
    if (Number.isNaN(lat) || Number.isNaN(lng)) return null

    return { lat, lng }
  } catch {
    // Errores de red: silencioso, el dueño puede marcar el pin a mano.
    return null
  }
}
