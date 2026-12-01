import { createClient } from '@/lib/supabase/server'
import { getCategories } from '@/app/actions/business'
import BusinessForm from '@/components/business/BusinessForm'
import BusinessGallery from '@/components/business/BusinessGallery'
import ResubmitButton from '@/components/business/ResubmitButton'
import type { Business, Category } from '@/types'

export const dynamic = 'force-dynamic'

export default async function NegocioPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>
}) {
  const { id } = await searchParams
  const categories = await getCategories()

  let business: Business | null = null

  if (id) {
    // Cargar el negocio específico verificando que pertenezca al usuario autenticado.
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      const { data } = await supabase
        .from('businesses')
        .select('*, categories(*), business_hours(*), photos(*)')
        .eq('id', id)
        .eq('owner_id', user.id)
        .maybeSingle()
      business = (data as Business) ?? null
    }
  }

  const isApproved = business?.status === 'approved'
  const isPending  = business?.status === 'pending'
  const isRejected = business?.status === 'rejected'
  // El dueño puede editar cuando está aprobado o rechazado; 'pending' es solo lectura.
  const canEdit = isApproved || isRejected

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        {business ? 'Editar negocio' : 'Registrar negocio'}
      </h1>

      {isPending && (
        <div className="mb-6 rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800">
          Tu negocio está en revisión. Te avisaremos cuando sea aprobado. Mientras
          tanto solo puedes ver los datos que registraste.
        </div>
      )}
      {isRejected && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <p>
            Tu negocio fue rechazado.
            {business?.rejection_reason ? ` Motivo: ${business.rejection_reason}.` : ''} Corrige
            los datos y vuelve a solicitar la aprobación.
          </p>
          <div className="mt-3">
            <ResubmitButton businessId={business!.id} />
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <BusinessForm
          business={business}
          categories={categories as Category[]}
          readOnly={business ? !canEdit : false}
        />
      </div>

      {business && id && (
        <div className="bg-white rounded-2xl shadow-sm p-6 mt-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Fotos del negocio</h2>
          {canEdit ? (
            <BusinessGallery businessId={business.id} photos={business.photos ?? []} />
          ) : (
            <p className="text-sm text-gray-500">
              Podrás agregar fotos cuando tu negocio sea aprobado.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
