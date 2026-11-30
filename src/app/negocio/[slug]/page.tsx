import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Phone, MessageCircle, MapPin, Clock, Globe, AtSign, ExternalLink } from 'lucide-react'
import { getBusinessBySlug } from '@/app/actions/business'
import { getDayName, socialUrl } from '@/lib/utils/business'
import { Button } from '@/components/ui/button'
import BusinessMapWrapper from '@/components/map/BusinessMapWrapper'
import OpenBadge from '@/components/business/OpenBadge'

export const dynamic = 'force-dynamic'

interface BusinessPageProps {
  params: Promise<{ slug: string }>
}

export default async function BusinessPage({ params }: BusinessPageProps) {
  const { slug } = await params
  const business = await getBusinessBySlug(slug)
  if (!business) notFound()

  // Normaliza los links sociales a URLs absolutas para el href. Devuelve null
  // cuando el campo está vacío, y en ese caso no se renderiza el botón.
  const websiteUrl = socialUrl(business.website, 'https://')
  const facebookUrl = socialUrl(business.facebook, 'https://facebook.com/')
  const instagramUrl = socialUrl(business.instagram, 'https://instagram.com/')

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 pt-6">
        <div className="relative h-56 md:h-64 w-full overflow-hidden rounded-2xl bg-gray-100">
          {business.cover_image ? (
            <Image
              src={business.cover_image}
              alt={business.name}
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-8xl">🏪</div>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{business.name}</h1>
              {business.categories && <p className="text-brand-accent font-medium mt-1">{business.categories.name}</p>}
            </div>
            {business.business_hours && <OpenBadge hours={business.business_hours} large />}
          </div>

          {business.description && <p className="text-gray-600 mt-4 leading-relaxed">{business.description}</p>}

          <div className="mt-6 flex flex-wrap gap-3">
            {business.phone && (
              <a href={`tel:${business.phone}`}>
                <Button variant="outline" className="gap-2"><Phone className="w-4 h-4" /> {business.phone}</Button>
              </a>
            )}
            {business.whatsapp && (
              <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <Button className="gap-2 bg-green-500 hover:bg-green-600"><MessageCircle className="w-4 h-4" /> WhatsApp</Button>
              </a>
            )}
            {websiteUrl && (
              <a href={websiteUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="gap-2"><Globe className="w-4 h-4" /> Sitio web</Button>
              </a>
            )}
            {facebookUrl && (
              <a href={facebookUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="gap-2"><ExternalLink className="w-4 h-4" /> Facebook</Button>
              </a>
            )}
            {instagramUrl && (
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="gap-2"><AtSign className="w-4 h-4" /> Instagram</Button>
              </a>
            )}
          </div>

          {business.address && (
            <p className="mt-4 text-gray-500 flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-brand" />{' '}
              {[business.address, business.city, business.state].filter(Boolean).join(', ')}
            </p>
          )}
        </div>

        {/* Hours */}
        {business.business_hours && business.business_hours.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Clock className="w-5 h-5" /> Horarios</h2>
            <div className="space-y-2">
              {[0, 1, 2, 3, 4, 5, 6].map(day => {
                const h = business.business_hours?.find(x => x.day_of_week === day)
                return (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="text-gray-700 font-medium">{getDayName(day)}</span>
                    <span className="text-gray-500">
                      {h?.is_closed || !h ? 'Cerrado' : `${h.opens_at?.slice(0, 5)} - ${h.closes_at?.slice(0, 5)}`}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Map */}
        {/* Map + navegación */}
        {(business.lat && business.lng) || business.address ? (
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                <MapPin className="w-5 h-5" /> Ubicación
              </h2>
              {/* Botón "Cómo llegar" → abre Google Maps */}
              <a
                href={
                  business.lat && business.lng
                    ? `https://www.google.com/maps/dir/?api=1&destination=${business.lat},${business.lng}`
                    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        [business.address, business.city, business.state].filter(Boolean).join(', ')
                      )}`
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="gap-2 text-sm">
                  <MapPin className="w-4 h-4" /> Cómo llegar
                </Button>
              </a>
            </div>
            {business.lat && business.lng ? (
              <BusinessMapWrapper
                lat={Number(business.lat)}
                lng={Number(business.lng)}
                name={business.name}
              />
            ) : (
              /* Sin coordenadas: mostrar solo la dirección con enlace a Maps */
              <div className="rounded-xl bg-slate-50 border border-gray-100 p-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-gray-700">
                    {[business.address, business.city, business.state].filter(Boolean).join(', ')}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Toca "Cómo llegar" para abrir Google Maps
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : null}

        {/* Photos */}
        {business.photos && business.photos.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <h2 className="font-semibold text-gray-900 mb-4">Fotos</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {business.photos.map((photo) => (
                <div key={photo.id} className="relative h-48 rounded-xl overflow-hidden">
                  <Image src={photo.url} alt="foto" fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
