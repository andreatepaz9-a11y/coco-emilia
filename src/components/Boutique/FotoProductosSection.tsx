import configPromise from '@payload-config'
import Image from 'next/image'
import { getPayload } from 'payload'
import React from 'react'

import type { Page } from '@/payload-types'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { IMAGE_QUALITY } from '@/utilities/imageQuality'
import { cn } from '@/utilities/ui'

import { CarruselProductos } from './CarruselProductos'
import { tarjetasDe } from './tarjetaProducto'

type Datos = Extract<NonNullable<Page['secciones']>[number], { blockType: 'fotoProductos' }>

export const FotoProductosSection: React.FC<{ datos: Datos }> = async ({ datos }) => {
  const payload = await getPayload({ config: configPromise })

  const filas = await Promise.all(
    (datos.filas ?? []).map(async (fila) => {
      const ids = (fila.categorias ?? []).map((c) => (typeof c === 'object' ? c.id : c))
      const { docs } = await payload.find({
        collection: 'products',
        depth: 1,
        limit: 8,
        overrideAccess: false,
        sort: '-createdAt',
        where: { category: { in: ids } },
      })
      const productos = tarjetasDe(docs)
      return { ...fila, productos }
    }),
  )

  const visibles = filas.filter((f) => f.productos.length > 0)
  if (visibles.length === 0) return null

  return (
    <div className="bg-background">
      {visibles.map((fila, i) => {
        const foto = typeof fila.foto === 'object' ? fila.foto : null
        const id = `fila-${fila.id ?? i}`
        return (
          <section aria-labelledby={id} className="grid md:grid-cols-2" key={id}>
            <div
              className={cn(
                'relative aspect-[4/5] bg-rosa md:aspect-auto md:min-h-[44rem]',
                i % 2 === 1 && 'md:order-2',
              )}
            >
              {foto?.url && (
                <Image
                  alt={foto.alt || fila.titulo}
                  className="object-cover"
                  fill
                  quality={IMAGE_QUALITY}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  src={getMediaUrl(foto.url, foto.updatedAt)}
                  style={{ objectPosition: `${foto.focalX ?? 50}% ${foto.focalY ?? 50}%` }}
                />
              )}
            </div>
            <div className="flex min-w-0 flex-col justify-center py-12 md:py-16">
              <div className="mb-8 px-5 md:px-10">
                <h2 className="font-serif text-4xl leading-[1.05] text-verde md:text-6xl" id={id}>
                  {fila.titulo}
                  {fila.tituloCursiva && <em className="block italic">{fila.tituloCursiva}</em>}
                </h2>
                {fila.texto && <p className="mt-4 max-w-sm text-foreground">{fila.texto}</p>}
              </div>
              <CarruselProductos fondo={fila.fondo ?? 'rosa'} productos={fila.productos} />
            </div>
          </section>
        )
      })}
    </div>
  )
}
