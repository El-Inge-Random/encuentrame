import { NextResponse } from 'next/server'
import { getOwnerBusinesses } from '@/app/actions/business'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')

  // Todos los negocios del dueño autenticado (la acción filtra por owner).
  const businesses = await getOwnerBusinesses()

  if (id) {
    // Negocio específico: getOwnerBusinesses ya restringe al dueño autenticado,
    // así que si no está en la lista es que no existe o no es suyo.
    const business = businesses.find((b) => b.id === id) ?? null
    return NextResponse.json({ business, businesses: business ? [business] : [] })
  }

  return NextResponse.json({ business: businesses[0] ?? null, businesses })
}
