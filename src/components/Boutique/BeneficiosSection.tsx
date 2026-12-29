import { Clock, Heart, Instagram, MapPin, Package, ShieldCheck } from 'lucide-react'
import React from 'react'

import type { Page } from '@/payload-types'

import { IconoCamion, IconoChispas, IconoRegalo, IconoTransferencia } from './IconosAnimados'

type Datos = Extract<NonNullable<Page['secciones']>[number], { blockType: 'beneficios' }>

const iconos = {
  corazon: Heart,
  escudo: ShieldCheck,
  instagram: Instagram,
  paquete: Package,
  reloj: Clock,
  ubicacion: MapPin,
} as const

export const BeneficiosSection: React.FC<{ datos: Datos }> = ({ datos }) => {
  const items = datos.items ?? []
  if (items.length === 0) return null
  const id = `beneficios-${datos.id}`

  return (
    <section
      aria-labelledby={datos.titulo ? `${id}-titulo` : undefined}
      className="bg-background py-16 md:py-24"
      id={id}
    >
      <div className="container">
        {datos.titulo && (
          <h2 className="mb-10 text-center font-serif text-3xl text-verde md:mb-14 md:text-4xl" id={`${id}-titulo`}>
            {datos.titulo}
          </h2>
        )}
        {/* En celular las tarjetas se quedan arriba al bajar y se montan una sobre otra */}
        <ul className="flex flex-col gap-6 md:grid md:gap-4 md:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] md:gap-x-5">
          {items.map((item, i) => {
            const nombre = item.icono ?? 'camion'
            const personalizados = {
              banco: IconoTransferencia,
              camion: IconoCamion,
              chispas: IconoChispas,
              regalo: IconoRegalo,
            } as const
            const Personalizado: React.FC<{ className?: string }> | undefined =
              personalizados[nombre as keyof typeof personalizados]
            const Icono = iconos[nombre as keyof typeof iconos] ?? Package
            return (
              <li
                className="beneficio sticky top-[calc(6.75rem+var(--i)*0.875rem)] flex min-h-[17rem] flex-col items-center justify-center rounded-xl bg-rosa-suave px-6 py-8 text-center shadow-[0_-4px_18px_rgba(0,0,0,0.08)] md:static md:min-h-0 md:justify-start md:px-4 md:shadow-none"
                key={item.id ?? item.texto}
                style={{ '--i': i } as React.CSSProperties}
              >
                <span className="beneficio-aro flex size-[4.5rem] items-center justify-center rounded-full bg-rosa text-verde">
                  {Personalizado ? (
                    <Personalizado className="size-12" />
                  ) : (
                    <Icono
                      aria-hidden="true"
                      className={`beneficio-icono beneficio-${nombre} size-7`}
                      strokeWidth={1.3}
                    />
                  )}
                </span>
                <span className="mt-5 font-serif text-xl leading-snug text-verde md:text-2xl">{item.texto}</span>
                {item.detalle && (
                  <span className="mt-2 max-w-[15rem] text-sm leading-relaxed text-foreground">{item.detalle}</span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
