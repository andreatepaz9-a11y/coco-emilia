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
  const tarjetas: Tarjeta[] = colecciones.manual
    ? colecciones.tarjetas
    : [...colecciones.tarjetas, ...deCategorias] // las tarjetas propias (ej. Ofertas) van primero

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
