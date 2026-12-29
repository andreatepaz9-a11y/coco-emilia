import { Instagram } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

import type { Page } from '@/payload-types'
import { estiloBoton } from '@/utilities/estiloBoton'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { INSTAGRAM_DM_URL } from '@/utilities/instagram'

type Datos = Extract<NonNullable<Page['secciones']>[number], { blockType: 'comoComprar' }>

export const ComoComprarSection: React.FC<{ datos: Datos }> = ({ datos }) => {
  const pasos = datos.pasos ?? []
  if (pasos.length === 0) return null
  const id = `como-comprar-${datos.id}`
  const foto = datos.imagen && typeof datos.imagen === 'object' && datos.imagen.url ? datos.imagen : null

  return (
    <section aria-labelledby={`${id}-titulo`} className="bg-background py-16 md:py-24" id={id}>
      <div className="container">
        <h2 className={`font-serif text-3xl leading-tight text-verde md:text-4xl ${foto ? '' : 'text-center'}`} id={`${id}-titulo`}>
          {datos.titulo}
          {datos.tituloCursiva && (
            <>
              {' '}
              <em className="italic text-verde">{datos.tituloCursiva}</em>
            </>
          )}
        </h2>

        <div
          className={`mt-10 grid items-center gap-10 md:mt-14 ${foto ? 'md:grid-cols-[1fr_1.1fr] md:gap-16' : ''}`}
        >
          {foto && (
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-xl bg-rosa md:max-w-none">
              <Image
                alt={foto.alt || 'Cómo comprar en Coco Emilia'}
                className="object-cover"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                src={getMediaUrl(foto.url, foto.updatedAt)}
              />
            </div>
          )}

          <div>
            <ol className={foto ? 'space-y-8' : 'grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4'}>
              {pasos.map((paso, i) => (
                <li className={foto ? 'flex gap-5' : 'flex flex-col items-center border-t border-verde/20 pt-8 text-center'} key={paso.id ?? i}>
                  <span
                    aria-hidden="true"
                    className="flex size-14 shrink-0 items-center justify-center rounded-full bg-rosa font-serif text-xl text-verde"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl leading-snug text-verde md:text-2xl">
                      {paso.titulo}
                      {paso.cursiva && <em className="block italic text-verde">{paso.cursiva}</em>}
                    </h3>
                    {paso.texto && (
                      <p className="mt-2 max-w-xl text-base leading-relaxed text-foreground">{paso.texto}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <a
              className={`${estiloBoton('verde', 'verde')} mt-10 gap-2 ${foto ? '' : 'mx-auto flex w-fit'}`}
              href={INSTAGRAM_DM_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Instagram aria-hidden="true" className="size-4" />
              {datos.botonTexto || 'Pedir por Instagram'}
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
