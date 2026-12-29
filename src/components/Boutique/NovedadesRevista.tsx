import { Instagram } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { IMAGE_QUALITY } from '@/utilities/imageQuality'
import { INSTAGRAM_DM_URL } from '@/utilities/instagram'

import type { TarjetaProducto } from './CarruselProductos'

type Props = { productos: TarjetaProducto[]; titulo: string; tituloCursiva: string }

// Una flor como la del logo: cinco pétalos y el centro
const Flor = ({ className, color }: { className: string; color: string }) => (
  <svg aria-hidden="true" className={`flor pointer-events-none absolute ${className}`} viewBox="-20 -20 40 40">
    {[0, 72, 144, 216, 288].map((giro) => (
      <ellipse cx="0" cy="-10" fill={color} key={giro} rx="7" ry="10" transform={`rotate(${giro})`} />
    ))}
    <circle fill="#f3d58a" r="4" />
  </svg>
)

// Banner con florecitas con el título y los tres productos más nuevos a su lado
export const NovedadesRevista: React.FC<Props> = ({ productos, titulo, tituloCursiva }) => (
  <div className="mx-auto grid max-w-6xl gap-4 px-5 md:grid-cols-[1.3fr_3fr]">
    <div className="relative flex flex-col items-center justify-center gap-6 overflow-hidden rounded-xl bg-rosa-suave px-6 py-16 text-center">
      {/* Pocas flores en las esquinas para que el título respire */}
      <Flor className="-left-10 -top-10 size-32" color="#f4cfd5" />
      <Flor className="right-5 top-6 size-10 rotate-12" color="#e8a9ba" />
      <Flor className="bottom-7 left-6 size-8 -rotate-12" color="#e8a9ba" />
      <Flor className="-bottom-12 -right-10 size-40 rotate-[20deg]" color="#f4cfd5" />
      <h2 className="relative font-serif text-3xl leading-tight text-verde md:text-4xl" id="novedades-titulo">
        {titulo} <em className="block italic">{tituloCursiva}</em>
      </h2>
      <Link
        className="relative flex min-h-11 items-center rounded-full bg-verde px-7 text-xs font-medium uppercase tracking-[0.1em] text-white"
        href="/search"
      >
        Ver todo
      </Link>
    </div>

    {/* En celular se deslizan de lado para que ninguno quede solo en una fila */}
    <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden">
      {productos.slice(0, 3).map((p) => (
        <li className="flex w-[62%] shrink-0 snap-start flex-col text-center md:w-auto" key={p.id}>
          <article className="group relative flex flex-1 flex-col">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-rosa">
              <Image
                alt={p.nombre}
                className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                fill
                quality={IMAGE_QUALITY}
                sizes="(min-width: 768px) 16rem, 62vw"
                src={p.imagen}
              />
            </div>
            <h3 className="mt-3 text-sm font-medium text-verde md:text-base">
              <Link className="after:absolute after:inset-0" href={p.href}>
                {p.nombre}
              </Link>
            </h3>
            <p className="text-sm tabular-nums text-verde">{p.precio}</p>
          </article>
          <a
            aria-label={`Pedir ${p.nombre} por Instagram (se abre en una pestaña nueva)`}
            className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-full bg-verde text-xs font-medium uppercase tracking-[0.1em] text-white"
            href={INSTAGRAM_DM_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Instagram aria-hidden="true" className="size-4" />
            Pedir
          </a>
        </li>
      ))}
    </ul>
  </div>
)
