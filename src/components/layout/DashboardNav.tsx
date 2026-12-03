'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Store, LogOut, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { signOut } from '@/app/actions/auth'

const navLinks = [
  { href: '/dashboard', label: 'Inicio', icon: LayoutDashboard },
  { href: '/dashboard', label: 'Mis Negocios', icon: Store },
]

interface DashboardNavProps {
  name: string | null
  email: string
}

export default function DashboardNav({ name, email }: DashboardNavProps) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const links = (
    <nav className="flex flex-col gap-1">
      {navLinks.map(({ href, label, icon: Icon }) => {
        const active = pathname === href
        return (
          <Link
            key={label}
            href={href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              active
                ? 'bg-brand/10 text-brand'
                : 'text-gray-700 hover:bg-brand/5 hover:text-brand'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </Link>
        )
      })}
    </nav>
  )

  const logoutBtn = (
    <form action={signOut}>
      <Button
        type="submit"
        variant="ghost"
        className="w-full justify-start gap-2 text-gray-600 hover:text-red-600"
      >
        <LogOut className="w-4 h-4" /> Cerrar sesión
      </Button>
    </form>
  )

  return (
    <>
      {/* Sidebar escritorio */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col">
        <div className="p-6 border-b">
          <p className="font-semibold text-gray-900">Mi Panel</p>
          {name && <p className="text-sm text-gray-700 truncate">{name}</p>}
          <p className="text-xs text-gray-500 truncate">{email}</p>
        </div>
        <div className="p-4 flex-1">{links}</div>
        <div className="p-4 border-t">{logoutBtn}</div>
      </aside>

      {/* Barra superior móvil */}
      <div className="md:hidden">
        <div className="flex items-center justify-between bg-white border-b px-4 h-14">
          <p className="font-semibold text-gray-900">Mi Panel</p>
          <button
            onClick={() => setOpen(!open)}
            className="text-gray-600 hover:text-gray-900"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {open && (
          <div className="bg-white border-b px-4 py-4 shadow-sm">
            {name && <p className="text-sm text-gray-700 truncate mb-0.5">{name}</p>}
            <p className="text-xs text-gray-400 truncate mb-3">{email}</p>
            {links}
            <div className="mt-3 pt-3 border-t">{logoutBtn}</div>
          </div>
        )}
      </div>
    </>
  )
}
