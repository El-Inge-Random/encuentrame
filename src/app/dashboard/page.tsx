import Link from 'next/link'
import { getOwnerBusinesses } from '@/app/actions/business'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Store, Clock, Eye, PlusCircle } from 'lucide-react'
import OpenBadge from '@/components/business/OpenBadge'
import ResubmitButton from '@/components/business/ResubmitButton'

const STATUS_BADGE = {
  pending:  { label: 'En revisión', className: 'bg-status-pending-bg text-status-pending-text' },
  approved: { label: 'Aprobado',    className: 'bg-status-approved-bg text-status-approved-text' },
  rejected: { label: 'Rechazado',   className: 'bg-status-rejected-bg text-status-rejected-text' },
} as const

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const businesses = await getOwnerBusinesses()

  if (businesses.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <Store className="w-16 h-16 text-gray-200 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Aún no tienes negocios</h1>
        <p className="text-gray-500 mb-6">Registra tu negocio para que tus clientes puedan encontrarte.</p>
        <Link href="/dashboard/negocio">
          <Button className="bg-brand hover:bg-brand-hover">Registrar mi primer negocio</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-2xl font-bold text-gray-900">Mis negocios</h1>
        <Link href="/dashboard/negocio">
          <Button className="gap-2 bg-brand hover:bg-brand-hover">
            <PlusCircle className="w-4 h-4" /> Registrar nuevo negocio
          </Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {businesses.map((business) => {
          const isApproved = business.status === 'approved'
          const isRejected = business.status === 'rejected'
          const canEdit = isApproved || isRejected
          const statusBadge = STATUS_BADGE[business.status]

          return (
            <div key={business.id} className="bg-white rounded-2xl shadow-sm p-6 overflow-hidden">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0 overflow-hidden">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-lg font-semibold text-gray-900 truncate">{business.name}</h2>
                    <Badge className={statusBadge.className}>{statusBadge.label}</Badge>
                  </div>
                  {business.categories && (
                    <p className="text-brand-accent text-sm mt-0.5">{business.categories.name}</p>
                  )}
                  {business.address && (
                    <p className="text-gray-500 text-sm mt-1 line-clamp-2">{business.address}</p>
                  )}
                </div>
                {isApproved && business.business_hours && (
                  <OpenBadge hours={business.business_hours} />
                )}
              </div>

              {business.status === 'pending' && (
                <p className="mt-4 rounded-lg bg-status-pending-bg border border-yellow-200 p-3 text-sm text-status-pending-text">
                  Tu negocio está en revisión. Te avisaremos cuando sea aprobado. Podrás
                  editar tus datos, horarios y fotos una vez aprobado.
                </p>
              )}
              {isRejected && (
                <div className="mt-4 rounded-lg bg-status-rejected-bg border border-red-200 p-3 text-sm text-status-rejected-text">
                  <p>
                    Tu negocio fue rechazado.
                    {business.rejection_reason ? ` Motivo: ${business.rejection_reason}.` : ''} Corrige
                    los datos y vuelve a solicitar la aprobación.
                  </p>
                  <div className="mt-3">
                    <ResubmitButton businessId={business.id} />
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 mt-5">
                <Link href={`/dashboard/negocio?id=${business.id}`}>
                  <Button variant="outline" className="gap-2">
                    <Store className="w-4 h-4" />
                    {canEdit ? 'Editar' : 'Ver negocio'}
                  </Button>
                </Link>
                {canEdit && (
                  <Link href={`/dashboard/horarios?id=${business.id}`}>
                    <Button variant="outline" className="gap-2">
                      <Clock className="w-4 h-4" /> Horarios
                    </Button>
                  </Link>
                )}
                {isApproved && (
                  <Link href={`/negocio/${business.slug}`} target="_blank">
                    <Button variant="ghost" className="gap-2">
                      <Eye className="w-4 h-4" /> Ver perfil
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
