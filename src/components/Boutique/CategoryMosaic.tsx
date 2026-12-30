import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'

import { categoryGroups } from '@/collections/categoryGroups'
import type { Media } from '@/payload-types'
import { categoryHref, getCategories } from '@/utilities/getCategories'
import { getInicio } from '@/utilities/getInicio'
import { getMediaUrl } from '@/utilities/getMediaUrl'

import { CarruselColecciones } from './CarruselColecciones'

type Tarjeta = {
  etiqueta: string
  fondo: 'rosa' | 'crema' | 'verde'
  grupo: string
  href: string
  id: string | number
  imagen: Media | null
  texto: string
  titulo: string
}

export const CategoryMosaic: React.FC = async () => {
  const [docs, { colecciones }] = await Promise.all([getCategories(), getInicio()])

  const deCategorias: Tarjeta[] = docs.map((category, i) => ({
    etiqueta: category.proximamente ? 'Próximamente' : '',
    fondo: i % 2 === 0 ? 'rosa' : 'crema',
    grupo:
      colecciones.nombresGrupos[category.group ?? ''] ||
      categoryGroups.find((g) => g.id === category.group)?.label ||
      'Colecciones',
    href: categoryHref(category),
    id: category.id,
    imagen: typeof category.image === 'object' ? category.image : null,
    texto: category.descripcion?.trim() || '',
    titulo: category.title,
  }))
  // Si una tarjeta del inicio se llama igual que una categoría (ej. "Ofertas"), toma de ella la
  // foto, el enlace y el "Próximamente", aunque la categoría no tenga grupo
  const nombre = (texto: string) => texto.trim().toLowerCase()
  const payload = await getPayload({ config: configPromise })
  const { docs: todas } = await payload.find({
    collection: 'categories',
    depth: 1,
    limit: 100,
    pagination: false,
  })
  const propias: Tarjeta[] = colecciones.tarjetas.map((tarjeta) => {
    const category = todas.find((c) => nombre(c.title) === nombre(tarjeta.titulo))
    if (!category) return tarjeta
    return {
      ...tarjeta,
      etiqueta: category.proximamente
        ? 'Próximamente'
        : tarjeta.etiqueta === 'Próximamente'
          ? ''
          : tarjeta.etiqueta,
      href: categoryHref(category),
      imagen: typeof category.image === 'object' && category.image ? category.image : tarjeta.imagen,
    }
  })

  // Manda el número de "Orden" de cada categoría. Las tarjetas propias sin categoría van primero,
  // y la categoría que ya tiene tarjeta no se repite
  const orden = (tarjeta: Tarjeta) =>
    todas.find((c) => nombre(c.title) === nombre(tarjeta.titulo))?.order ?? -1
  const tarjetas: Tarjeta[] = colecciones.manual
    ? propias
    : [
        ...propias,
        ...deCategorias.filter((c) => !propias.some((p) => nombre(p.titulo) === nombre(c.titulo))),
      ].sort((a, b) => orden(a) - orden(b))

  if (tarjetas.length === 0) return null

  return (
    <section aria-labelledby="categorias-titulo" className="scroll-mt-20 py-16 md:py-24" id="categorias">
      <h2 className="mb-10 px-5 text-center font-serif text-3xl text-verde md:text-4xl" id="categorias-titulo">
        {colecciones.titulo} <em className="italic">{colecciones.tituloCursiva}</em>
      </h2>

      <CarruselColecciones
        tarjetas={tarjetas.map((t) => ({
          alt: t.imagen?.alt || t.titulo,
          etiqueta: t.etiqueta,
          href: t.href,
          id: t.id,
          imagen: t.imagen?.url ? getMediaUrl(t.imagen.url, t.imagen.updatedAt) : null,
          titulo: t.titulo,
        }))}
      />
    </section>
  )
}
