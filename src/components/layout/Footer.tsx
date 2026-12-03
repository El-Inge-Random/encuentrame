'use client'

import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { signOut } from '@/app/actions/auth'
import CurrentYear from './CurrentYear'

interface FooterProps {
  isLoggedIn?: boolean
}

export default function Footer({ isLoggedIn = false }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 mt-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-1">
              <MapPin className="w-5 h-5 text-brand-accent" />
              Encuentrame
            </div>
            <p className="text-sm">Descubre los negocios cerca de ti.</p>
          </div>
          <div className="flex flex-col gap-1 text-sm">
            <Link href="/buscar" className="hover:text-white transition-colors">Explorar negocios</Link>
            <Link href={isLoggedIn ? '/dashboard/negocio' : '/auth/registro'} className="hover:text-white transition-colors">Registra tu negocio</Link>
            <Link href="/recomendar" className="hover:text-white transition-colors">Recomienda un negocio</Link>
            {isLoggedIn ? (
              <form action={signOut}>
                <button type="submit" className="hover:text-white transition-colors text-left">
                  Cerrar sesión
                </button>
              </form>
            ) : (
              <Link href="/auth/login" className="hover:text-white transition-colors">Iniciar sesión</Link>
            )}
            <Link href="/privacidad" className="hover:text-white transition-colors">Aviso de privacidad</Link>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-800 text-xs text-center">
          © <CurrentYear /> Encuentrame · Directorio de negocios locales
        </div>
      </div>
    </footer>
  )
}
