'use client'
import { Instagram } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'

import { Logo } from '@/components/Logo/Logo'

const ES_INSTAGRAM = /^https:\/\/(www\.)?(instagram\.com|ig\.me)\//

// En el celular, antes de salir a Instagram mostramos una ventanita con el estilo de la tienda
export const AvisoInstagram: React.FC = () => {
  const ref = useRef<HTMLDialogElement>(null)
  const [destino, setDestino] = useState('')

  useEffect(() => {
    const alTocar = (event: MouseEvent) => {
      if (!window.matchMedia('(max-width: 767px)').matches) return
      const enlace = (event.target as Element).closest?.('a')
      if (!enlace || enlace.dataset.directo !== undefined || !ES_INSTAGRAM.test(enlace.href)) return
      event.preventDefault()
      setDestino(enlace.href)
      ref.current?.showModal()
    }

    document.addEventListener('click', alTocar)
    return () => document.removeEventListener('click', alTocar)
  }, [])

  const cerrar = () => ref.current?.close()

  return (
    <dialog
      aria-labelledby="aviso-instagram-titulo"
      className="m-auto w-[min(20rem,calc(100%-2.5rem))] rounded-2xl bg-rosa-suave p-0 text-verde shadow-xl backdrop:bg-black/40"
      // Tocar fuera de la ventanita también la cierra
      onClick={(event) => event.target === event.currentTarget && cerrar()}
      ref={ref}
    >
      <div className="flex flex-col items-center px-6 py-8 text-center">
        <Logo className="h-16" />
        <h2 className="mt-4 font-serif text-2xl" id="aviso-instagram-titulo">
          Te llevamos a Instagram
        </h2>
        <p className="mt-2 text-sm">Allí puedes ver más y hacer tu pedido.</p>
        <a
          className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-verde text-xs font-medium uppercase tracking-[0.1em]"
          data-directo=""
          href={destino}
          onClick={cerrar}
          rel="noopener noreferrer"
          target="_blank"
        >
          <Instagram aria-hidden="true" className="size-4" />
          Ir a Instagram
        </a>
        <button
          className="mt-2 min-h-11 cursor-pointer px-4 text-xs font-medium uppercase tracking-[0.1em] underline underline-offset-4"
          onClick={cerrar}
          type="button"
        >
          Seguir aquí
        </button>
      </div>
    </dialog>
  )
}
