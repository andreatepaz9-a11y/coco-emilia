'use client'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useCallback, useEffect, useState } from 'react'

import { cn } from '@/utilities/ui'

export type SlideHero = {
  alt: string
  boton: { href: string; newTab: boolean; texto: string } | null
  etiqueta: string
  posicion?: string
  src: string
  texto: string
  titulo: string
  tituloCursiva: string
}

const flecha =
  'absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/40 md:flex'

export const HeroCarrusel: React.FC<{ botonClase: string; slides: SlideHero[] }> = ({
  botonClase,
  slides,
}) => {
  const [activa, setActiva] = useState(0)
  const [pausa, setPausa] = useState(false)
  const n = slides.length

  const ir = useCallback((i: number) => setActiva((i + n) % n), [n])

  useEffect(() => {
    if (n < 2 || pausa) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const intervalo = setInterval(() => setActiva((a) => (a + 1) % n), 6500)
    return () => clearInterval(intervalo)
  }, [n, pausa])

  return (
    <section
      aria-label="Portada"
      aria-roledescription="carrusel"
      className="relative h-[calc(100svh-2.1rem)] min-h-[34rem] overflow-hidden bg-rosa text-white"
      data-portada-completa
      onBlur={() => setPausa(false)}
      onFocus={() => setPausa(true)}
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
    >
      {slides.map((slide, i) => {
        const visible = i === activa
        const Titulo = i === 0 ? 'h1' : 'h2'
        const objectPosition = slide.posicion ?? 'center 25%'
        return (
          <div
            aria-hidden={!visible}
            className={cn(
              'absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none',
              visible ? 'opacity-100' : 'pointer-events-none opacity-0',
            )}
            key={i}
          >
            <Image
              alt={slide.alt}
              className="object-cover"
              fill
              priority={i === 0}
              quality={80}
              sizes="100vw"
              src={slide.src}
              style={{ objectPosition }}
            />
            {/* Sombra arriba para el menú y abajo a la izquierda para el texto */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent md:bg-gradient-to-tl"
            />
            <div className="relative flex h-full flex-col justify-end px-6 pb-16 md:px-12 md:pb-14">
              <div
                className={cn(
                  'max-w-3xl md:ml-auto md:max-w-[42%]',
                  visible && 'entrada',
                )}
              >
                {slide.etiqueta && (
                  <p className="mb-4 text-[0.8125rem] font-medium uppercase tracking-[0.16em]">
                    {slide.etiqueta}
                  </p>
                )}
                <Titulo className="font-serif text-5xl leading-[1.02] tracking-tight md:text-[clamp(2.25rem,6.5vh,4.5rem)]">
                  {slide.titulo} <em className="italic">{slide.tituloCursiva}</em>
                </Titulo>
                {slide.texto && (
                  <p className="mt-5 max-w-md text-base leading-relaxed text-white/90 md:text-lg">
                    {slide.texto}
                  </p>
                )}
                {slide.boton && (
                  <Link
                    className={cn('mt-7', botonClase)}
                    href={slide.boton.href}
                    rel={slide.boton.newTab ? 'noopener noreferrer' : undefined}
                    tabIndex={visible ? 0 : -1}
                    target={slide.boton.newTab ? '_blank' : undefined}
                  >
                    {slide.boton.texto}
                  </Link>
                )}
              </div>
            </div>
          </div>
        )
      })}

      {n > 1 && (
        <>
          <button
            aria-label="Portada anterior"
            className={cn(flecha, 'left-4')}
            onClick={() => ir(activa - 1)}
            type="button"
          >
            <ChevronLeft aria-hidden="true" className="size-6" />
          </button>
          <button
            aria-label="Portada siguiente"
            className={cn(flecha, 'right-4')}
            onClick={() => ir(activa + 1)}
            type="button"
          >
            <ChevronRight aria-hidden="true" className="size-6" />
          </button>
          <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2 md:bottom-8">
            {slides.map((_, i) => (
              <button
                aria-current={i === activa}
                aria-label={`Ir a la portada ${i + 1}`}
                className={cn(
                  'h-2 cursor-pointer rounded-full transition-all duration-300',
                  i === activa ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80',
                )}
                key={i}
                onClick={() => ir(i)}
                type="button"
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
