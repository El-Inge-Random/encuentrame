'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'

interface ImageModalProps {
  src: string
  alt: string
}

export default function ImageModal({ src, alt }: ImageModalProps) {
  const [open, setOpen] = useState(false)

  // Cerrar con Escape
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open])

  // Bloquear scroll del body cuando el modal está abierto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      {/* Imagen clickeable */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative w-full h-full block group"
        aria-label="Ver imagen completa"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover transition-opacity group-hover:opacity-90"
        />
        {/* Hint de zoom al hacer hover */}
        <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="bg-black/50 text-white text-xs px-3 py-1 rounded-full">
            Ver imagen
          </span>
        </span>
      </button>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setOpen(false)}
        >
          {/* Botón cerrar */}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Imagen a tamaño completo */}
          <div
            className="relative max-w-5xl w-full max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={src}
              alt={alt}
              width={1200}
              height={800}
              className="w-full h-auto max-h-[90vh] object-contain rounded-xl"
              unoptimized
            />
          </div>
        </div>
      )}
    </>
  )
}
