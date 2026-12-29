'use client'
import React, { useRef, useState } from 'react'

import { cn } from '@/utilities/ui'

type Grupo = { contenido: React.ReactNode; id: string; titulo: string }

export const Pestanas: React.FC<{ grupos: Grupo[]; label: string }> = ({ grupos, label }) => {
  const [activo, setActivo] = useState(grupos[0]?.id)
  const botones = useRef<(HTMLButtonElement | null)[]>([])

  const alTeclear = (event: React.KeyboardEvent, i: number) => {
    const paso = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!paso) return
    event.preventDefault()
    const siguiente = (i + paso + grupos.length) % grupos.length
    setActivo(grupos[siguiente]?.id)
    botones.current[siguiente]?.focus()
  }

  return (
    <div>
      {grupos.length > 1 && (
        <div
          aria-label={label}
          className="mb-10 flex flex-wrap justify-center gap-2 md:mb-14"
          role="tablist"
        >
          {grupos.map((grupo, i) => (
            <button
              aria-controls={`panel-${grupo.id}`}
              aria-selected={activo === grupo.id}
              className={cn(
                'h-11 cursor-pointer rounded-full border border-verde px-6 text-[0.8125rem] font-medium uppercase tracking-[0.1em] transition-colors duration-200',
                activo === grupo.id ? 'bg-rosa text-verde' : 'text-verde hover:bg-rosa/50',
              )}
              id={`pestana-${grupo.id}`}
              key={grupo.id}
              onClick={() => setActivo(grupo.id)}
              onKeyDown={(event) => alTeclear(event, i)}
              ref={(el) => {
                botones.current[i] = el
              }}
              role="tab"
              tabIndex={activo === grupo.id ? 0 : -1}
              type="button"
            >
              {grupo.titulo}
            </button>
          ))}
        </div>
      )}
      {grupos.map((grupo) => (
        <div
          aria-labelledby={`pestana-${grupo.id}`}
          hidden={activo !== grupo.id}
          id={`panel-${grupo.id}`}
          key={grupo.id}
          role={grupos.length > 1 ? 'tabpanel' : undefined}
        >
          {grupo.contenido}
        </div>
      ))}
    </div>
  )
}
