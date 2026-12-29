import { Instagram, Plus } from 'lucide-react'
import React from 'react'

import type { Page } from '@/payload-types'
import { INSTAGRAM_DM_URL } from '@/utilities/instagram'

type Datos = Extract<NonNullable<Page['secciones']>[number], { blockType: 'preguntas' }>

export const PreguntasSection: React.FC<{ datos: Datos }> = ({ datos }) => {
  const items = datos.items ?? []
  if (items.length === 0) return null
  const id = `preguntas-${datos.id}`

  return (
    <section aria-labelledby={`${id}-titulo`} className="bg-rosa-suave py-16 md:py-24" id={id}>
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="mb-10 text-center font-serif text-3xl text-verde md:text-4xl" id={`${id}-titulo`}>
          {datos.titulo || 'Preguntas frecuentes'}
        </h2>
        <div className="space-y-3">
          {items.map((item) => (
            <details
              className="group rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md open:shadow-md"
              key={item.id ?? item.pregunta}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 text-base font-medium text-verde md:px-7 md:text-lg [&::-webkit-details-marker]:hidden">
                {item.pregunta}
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-rosa transition-colors group-open:bg-verde group-open:text-white">
                  <Plus
                    aria-hidden="true"
                    className="size-5 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                    strokeWidth={1.5}
                  />
                </span>
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-foreground md:px-7 md:pr-20">{item.respuesta}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-verde">¿Te quedó otra duda?</p>
        <a
          className="mx-auto mt-3 flex min-h-12 w-fit items-center gap-2 rounded-full bg-verde px-7 text-xs font-medium uppercase tracking-[0.1em] text-white"
          href={INSTAGRAM_DM_URL}
          rel="noopener noreferrer"
          target="_blank"
        >
          <Instagram aria-hidden="true" className="size-4" />
          Escríbenos por Instagram
          <span className="sr-only">(se abre en una pestaña nueva)</span>
        </a>
      </div>
    </section>
  )
}
