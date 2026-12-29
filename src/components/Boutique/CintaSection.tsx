import React from 'react'

import type { Page } from '@/payload-types'

type Datos = Extract<NonNullable<Page['secciones']>[number], { blockType: 'cinta' }>

const Florecita: React.FC = () => (
  <svg aria-hidden="true" className="size-4 shrink-0 text-rosa" viewBox="-20 -20 40 40">
    {[0, 72, 144, 216, 288].map((giro) => (
      <ellipse cx="0" cy="-9" fill="currentColor" key={giro} rx="6.2" ry="9" transform={`rotate(${giro})`} />
    ))}
    <circle cx="0" cy="0" fill="#fff" r="3.4" />
  </svg>
)

export const CintaSection: React.FC<{ datos: Datos }> = ({ datos }) => {
  const mensajes = (datos.mensajes ?? []).map((m) => m.texto).filter(Boolean)
  if (mensajes.length === 0) return null

  // La lista se repite para que el movimiento nunca deje un hueco
  const tira = [...mensajes, ...mensajes, ...mensajes, ...mensajes]

  return (
    <section aria-label="Mensajes de la tienda" className="cinta overflow-hidden bg-verde py-3.5 text-white">
      <div className="cinta-pista flex w-max items-center">
        {[0, 1].map((copia) => (
          <ul aria-hidden={copia === 1} className="flex shrink-0 items-center" key={copia}>
            {tira.map((texto, i) => (
              <li className="flex items-center gap-6 pr-6 text-[0.8125rem] font-medium uppercase tracking-[0.14em]" key={i}>
                <span>{texto}</span>
                <Florecita />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
