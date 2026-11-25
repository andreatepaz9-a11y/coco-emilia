'use client'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useCallback, useEffect, useRef, useState } from 'react'

import { cn } from '@/utilities/ui'

export type TarjetaEnfoque = {
  alt: string
  etiqueta: string
  fondo: 'rosa' | 'crema' | 'verde'
  href: string
  id: string | number
  src: string | null
  texto: string
  titulo: string
}

const fondos = {
  rosa: 'bg-rosa text-verde',
  crema: 'bg-crema text-verde',
  verde: 'bg-verde text-white',
} as const

const botonClase =
  'flex size-14 cursor-pointer items-center justify-center rounded-full bg-background text-verde shadow-sm ring-1 ring-verde/15 transition-colors duration-200 hover:bg-rosa '

export const CarruselEnfoque: React.FC<{ tarjetas: TarjetaEnfoque[] }> = ({ tarjetas }) => {
  const n = tarjetas.length
  const bucle = n > 1
  // Con varias tarjetas se repite la lista tres veces para que siempre haya vecinas a los lados
  const lista = bucle ? [...tarjetas, ...tarjetas, ...tarjetas] : tarjetas
  const [activa, setActiva] = useState(bucle ? n : 0)
  const [animar, setAnimar] = useState(false)
  const [desplazamiento, setDesplazamiento] = useState(0)
  const marco = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLLIElement | null)[]>([])
  const toque = useRef<number | null>(null)

  const centrar = useCallback(() => {
    const el = items.current[activa]
    const contenedor = marco.current
    if (!el || !contenedor || contenedor.clientWidth === 0) return
    setDesplazamiento(contenedor.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2))
  }, [activa])

  useEffect(() => {
    centrar()
    const contenedor = marco.current
    if (!contenedor || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(centrar)
    observer.observe(contenedor)
    return () => observer.disconnect()
  }, [centrar])

  // Al llegar a la primera o tercera copia, salta sin animación a la copia del medio
  useEffect(() => {
    if (!bucle || (activa >= n && activa < 2 * n)) return
    const espera = setTimeout(() => {
      setAnimar(false)
      setActiva((actual) => (actual >= 2 * n ? actual - n : actual + n))
    }, 520)
    return () => clearTimeout(espera)
  }, [activa, bucle, n])

  useEffect(() => {
    if (animar) return
    const frame = requestAnimationFrame(() => setAnimar(true))
    return () => cancelAnimationFrame(frame)
  }, [animar])

  const ir = (i: number) => {
    setAnimar(true)
    setActiva(bucle ? i : Math.min(Math.max(i, 0), n - 1))
  }

  return (
    <div>
      <div
        className="overflow-hidden py-6"
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') ir(activa + 1)
          if (event.key === 'ArrowLeft') ir(activa - 1)
        }}
        onTouchEnd={(event) => {
          if (toque.current === null) return
          const dx = event.changedTouches[0]!.clientX - toque.current
          if (Math.abs(dx) > 40) ir(activa + (dx < 0 ? 1 : -1))
          toque.current = null
        }}
        onTouchStart={(event) => {
          toque.current = event.touches[0]!.clientX
        }}
        ref={marco}
        role="group"
        tabIndex={0}
      >
        <ul
          className={cn(
            'flex items-start gap-4 md:gap-8',
            animar && 'transition-transform duration-500 ease-out motion-reduce:transition-none',
          )}
          style={{ transform: `translateX(${desplazamiento}px)` }}
        >
          {lista.map((t, i) => {
            const esActiva = i === activa
            return (
              <li
                aria-current={esActiva}
                className={cn(
                  'w-[74vw] shrink-0 sm:w-[22rem] lg:w-[26rem]',
                  animar && 'transition-all duration-500 ease-out motion-reduce:transition-none',
                  esActiva ? 'scale-100 opacity-100' : 'scale-90 opacity-60 blur-[3px]',
                )}
                key={`${i}-${t.id}`}
                ref={(el) => {
                  items.current[i] = el
                }}
              >
                <Link
                  aria-hidden={!esActiva}
                  className="group block"
                  href={t.href}
                  onClick={(event) => {
                    if (!esActiva) {
                      event.preventDefault()
                      ir(i)
                    }
                  }}
                  tabIndex={esActiva ? 0 : -1}
                >
                  <div className="rounded-xl bg-background p-3 shadow-sm ring-1 ring-verde/10">
                    <div
                      className={cn(
                        'relative aspect-square overflow-hidden rounded-xl',
                        !t.src && fondos[t.fondo],
                      )}
                    >
                      {t.src ? (
                        <Image
                          alt={t.alt}
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                          fill
                          sizes="(min-width: 1024px) 26rem, 74vw"
                          src={t.src}
                        />
                      ) : (
                        <span className="absolute inset-0 flex items-center justify-center p-6 text-center font-serif text-4xl italic">
                          {t.titulo}
                        </span>
                      )}
                      {t.etiqueta && (
                        <span className="absolute left-3 top-3 rounded-md bg-rosa px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-verde">
                          {t.etiqueta}
                        </span>
                      )}
                    </div>
                    <h3 className="px-3 pb-3 pt-5 font-serif text-3xl leading-tight md:text-4xl">
                      {t.titulo}
                    </h3>
                  </div>
                  <div className="mt-2 rounded-xl bg-background/90 px-6 py-5 ring-1 ring-verde/10">
                    <p className="mb-1.5 text-[0.6875rem] font-medium uppercase tracking-[0.18em] opacity-70">
                      Ver colección →
                    </p>
                    {t.texto && <p className="text-sm leading-relaxed md:text-base">{t.texto}</p>}
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>

      {bucle && (
        <div className="mt-4 flex gap-2">
          <button
            aria-label="Anterior"
            className={botonClase}
            onClick={() => ir(activa - 1)}
            type="button"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            aria-label="Siguiente"
            className={botonClase}
            onClick={() => ir(activa + 1)}
            type="button"
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      )}
    </div>
  )
}
