import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import { enlaceSeguro } from '@/utilities/enlaceSeguro'
import { inicioDefaults } from '@/Inicio/defaults'
import type { Page } from '@/payload-types'

const text = (value: string | null | undefined, fallback: string) =>
  typeof value === 'string' ? value : fallback

export type SeccionInicio = NonNullable<Page['secciones']>[number]

export const getInicio = cache(async () => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'pages',
    depth: 1,
    limit: 1,
    pagination: false,
    where: { slug: { equals: 'home' } },
  })
  const doc: Partial<Page> = docs[0] ?? {}
  const d = inicioDefaults

  const lista = (doc.secciones ?? []).filter((s) => !!s.blockType)
  const orden: SeccionInicio[] =
    lista.length > 0
      ? lista
      : (['colecciones', 'novedades', 'historia', 'instagram'] as const).map((blockType) => ({
          blockType,
          id: blockType,
        }))

  return {
    orden,
    colecciones: {
      etiqueta: text(doc.colecciones?.etiqueta, d.colecciones.etiqueta),
      titulo: text(doc.colecciones?.titulo, d.colecciones.titulo),
      tituloCursiva: text(doc.colecciones?.tituloCursiva, d.colecciones.tituloCursiva),
      manual: doc.colecciones?.modo === 'manual',
      nombresGrupos: {
        ropa: text(doc.colecciones?.nombreRopa, 'Ropa'),
        kids: text(doc.colecciones?.nombreKids, 'Kids'),
        accesorios: text(doc.colecciones?.nombreAccesorios, 'Accesorios'),
      } as Record<string, string>,
      tarjetas: (doc.colecciones?.tarjetas ?? []).map((t) => ({
        id: t.id ?? t.titulo,
        titulo: t.titulo,
        etiqueta: t.etiqueta?.trim() || '',
        texto: t.texto?.trim() || '',
        grupo: t.grupo?.trim() || 'Colecciones',
        href: enlaceSeguro(t.enlace, '#'),
        imagen: t.imagen && typeof t.imagen === 'object' ? t.imagen : null,
        fondo: t.fondo ?? 'rosa',
      })),
    },
    novedades: {
      mostrar: doc.novedades?.mostrar ?? d.novedades.mostrar,
      etiqueta: text(doc.novedades?.etiqueta, d.novedades.etiqueta),
      titulo: text(doc.novedades?.titulo, d.novedades.titulo),
      tituloCursiva: text(doc.novedades?.tituloCursiva, d.novedades.tituloCursiva),
      cantidad: doc.novedades?.cantidad ?? d.novedades.cantidad,
      manual: doc.novedades?.modo === 'manual',
      productos: (doc.novedades?.productos ?? []).map((p) => (typeof p === 'object' ? p.id : p)),
    },
    historia: {
      mostrar: doc.historia?.mostrar ?? d.historia.mostrar,
      etiqueta: text(doc.historia?.etiqueta, d.historia.etiqueta),
      titulo: text(doc.historia?.titulo, d.historia.titulo),
      tituloCursiva: text(doc.historia?.tituloCursiva, d.historia.tituloCursiva),
      texto: text(doc.historia?.texto, d.historia.texto),
      botonTexto: text(doc.historia?.botonTexto, d.historia.botonTexto),
      botonEnlace: enlaceSeguro(doc.historia?.botonEnlace, ''),
      colorBoton: doc.historia?.colorBoton,
    },
  }
})
