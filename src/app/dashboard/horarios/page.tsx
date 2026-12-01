import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import HoursEditor from './HoursEditor'
import type { Business } from '@/types'

export const dynamic = 'force-dynamic'

export default async function HorariosPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>
}) {
  const { id } = await searchParams

  // Sin ?id= en la URL: pedir al usuario que seleccione desde su panel.
  if (!id) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Gestionar horarios</h1>
        <p className="text-gray-500 mb-6">
          Selecciona un negocio desde tu panel para gestionar sus horarios.
        </p>
        <Link href="/dashboard">
          <Button className="bg-brand hover:bg-brand-hover">Ir a Mis negocios</Button>
        </Link>
      </div>
    )
  }

  // Cargar el negocio verificando que pertenezca al dueño autenticado.
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let business: Business | null = null
  if (user) {
    const { data } = await supabase
      .from('businesses')
      .select('*, business_hours(*)')
      .eq('id', id)
      .eq('owner_id', user.id)
      .maybeSingle()
    business = (data as Business) ?? null
  }

  // ?id= no correspondía a ningún negocio del dueño.
  if (!business) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Negocio no encontrado</h1>
        <p className="text-gray-500 mb-6">
          No se encontró el negocio solicitado o no tienes permiso para verlo.
        </p>
        <Link href="/dashboard">
          <Button className="bg-brand hover:bg-brand-hover">Volver a Mis negocios</Button>
        </Link>
      </div>
    )
  }

  // El negocio existe pero está en revisión ('pending'): solo lectura.
  if (business.status === 'pending') {
    return (
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Gestionar horarios</h1>
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <p className="rounded-lg bg-yellow-50 border border-yellow-200 p-4 text-sm text-yellow-800">
            Tu negocio está en revisión. Podrás gestionar tus horarios cuando sea aprobado.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Gestionar horarios</h1>
      {business.status === 'rejected' && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          Tu negocio fue rechazado.
          {business.rejection_reason ? ` Motivo: ${business.rejection_reason}.` : ''} Corrige los datos
          y vuelve a solicitar la aprobación desde tu panel.
        </div>
      )}
      <HoursEditor
        businessId={business.id}
        initialHours={business.business_hours ?? []}
      />
    </div>
  )
}
