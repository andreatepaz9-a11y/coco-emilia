'use client'
import { ArrowLeft, ArrowRight, Instagram } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useRef } from 'react'

import { IMAGE_QUALITY } from '@/utilities/imageQuality'
import { INSTAGRAM_DM_URL } from '@/utilities/instagram'
import { cn } from '@/utilities/ui'

export type TarjetaProducto = {
  categoria: string
  href: string
  id: number
  imagen: string
  nombre: string
  precio: string
}

const boton =
  'flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-verde text-white transition-colors hover:bg-verde/85'

export const CarruselProductos: React.FC<{
  fondo: 'rosa' | 'crema' | 'suave'
  productos: TarjetaProducto[]
}> = ({ fondo, productos }) => {
  const pista = useRef<HTMLUListElement>(null)
  const suave = fondo === 'suave'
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
        {productos.map((p) => (
          <li
            className={cn(
              'group relative flex w-[72%] shrink-0 snap-start flex-col rounded-xl p-3',
              suave ? 'bg-rosa-suave sm:w-[40%] lg:w-[23.5%]' : 'sm:w-[46%]',
              fondo === 'rosa' && 'bg-rosa',
              fondo === 'crema' && 'bg-crema',
            )}
            key={p.id}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Image
                alt={p.nombre}
                className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                fill
                quality={IMAGE_QUALITY}
                sizes="(min-width: 768px) 22vw, 70vw"
                src={p.imagen}
              />
              <span className="absolute left-2 top-2 rounded-full bg-white px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-verde">
                {p.categoria}
              </span>
              {!suave && (
              <a
                aria-label={`Pedir ${p.nombre} por Instagram (se abre en una pestaña nueva)`}
                className="absolute right-2 top-2 z-10 flex size-10 items-center justify-center rounded-full bg-white text-verde transition-transform hover:scale-110"
                href={INSTAGRAM_DM_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Instagram aria-hidden="true" className="size-5" />
              </a>
              )}
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-3 px-1 pb-1 text-verde">
              <h3 className="text-sm font-medium">
                <Link className="after:absolute after:inset-0" href={p.href}>
                  {p.nombre}
                </Link>
              </h3>
              <p className="shrink-0 text-sm tabular-nums">{p.precio}</p>
            </div>
            {suave && (
              <a
                className="relative z-10 mt-3 flex min-h-11 items-center justify-center gap-2 rounded-full bg-verde text-xs font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-verde/85"
                href={INSTAGRAM_DM_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Instagram aria-hidden="true" className="size-4" />
                Pedir
                <span className="sr-only">{p.nombre} por Instagram (se abre en una pestaña nueva)</span>
              </a>
            )}
          </li>
        ))}
      </ul>
      {productos.length > 2 && (
        <div className="mt-5 flex justify-end gap-2 px-5 md:px-10">
          <button aria-label="Productos anteriores" className={boton} onClick={() => mover(-1)} type="button">
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button aria-label="Más productos" className={boton} onClick={() => mover(1)} type="button">
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      )}
    </div>
  )
}
