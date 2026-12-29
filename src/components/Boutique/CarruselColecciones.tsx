'use client'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useRef } from 'react'

import { IMAGE_QUALITY } from '@/utilities/imageQuality'
import { cn } from '@/utilities/ui'

export type TarjetaColeccion = {
  alt: string
  etiqueta: string
  href: string
  id: string | number
  imagen: string | null
  titulo: string
}

const flecha =
  'flex size-11 cursor-pointer items-center justify-center rounded-full bg-verde text-white transition-colors hover:bg-verde/85'

export const CarruselColecciones: React.FC<{ tarjetas: TarjetaColeccion[] }> = ({ tarjetas }) => {
  const pista = useRef<HTMLUListElement>(null)
  const mover = (sentido: 1 | -1) => {
    const el = pista.current
    if (el) el.scrollBy({ behavior: 'smooth', left: sentido * el.clientWidth * 0.8 })
  }

  return (
    <div>
      <ul
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:px-10 [&::-webkit-scrollbar]:hidden"
        ref={pista}
        style={{ scrollPaddingInline: '1.25rem' }}
      >
        {tarjetas.map((t) => (
          <li
            className="group relative flex w-[72%] shrink-0 snap-start flex-col rounded-xl bg-rosa-suave p-3 sm:w-[40%] lg:w-[23.5%]"
            key={t.id}
          >
            <div className={cn('relative aspect-[4/5] overflow-hidden rounded-lg', !t.imagen && 'bg-rosa')}>
              {t.imagen && (
                <Image
                  alt={t.alt}
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  fill
                  quality={IMAGE_QUALITY}
                  sizes="(min-width: 1024px) 23vw, 70vw"
                  src={t.imagen}
                />
              )}
              {t.etiqueta && (
                <span className="absolute left-2 top-2 rounded-full bg-white px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-verde">
                  {t.etiqueta}
                </span>
              )}
            </div>
            <h3 className="mt-3 text-center font-serif text-xl text-verde">{t.titulo}</h3>
            <Link
              className="mt-3 flex min-h-11 items-center justify-center rounded-full bg-verde text-xs font-medium uppercase tracking-[0.1em] text-white transition-colors after:absolute after:inset-0 hover:bg-verde/85"
              href={t.href}
            >
              Ver colección
              <span className="sr-only">: {t.titulo}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex justify-end gap-2 px-5 md:px-10">
        <button aria-label="Colecciones anteriores" className={flecha} onClick={() => mover(-1)} type="button">
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <button aria-label="Más colecciones" className={flecha} onClick={() => mover(1)} type="button">
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  )
}
