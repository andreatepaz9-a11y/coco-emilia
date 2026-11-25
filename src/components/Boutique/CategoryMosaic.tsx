import React from 'react'

import { categoryGroups } from '@/collections/categoryGroups'
import type { Media } from '@/payload-types'
import { categoryHref, getCategories } from '@/utilities/getCategories'
import { getInicio } from '@/utilities/getInicio'
import { getMediaUrl } from '@/utilities/getMediaUrl'

import { CarruselEnfoque } from './CarruselEnfoque'
import { Pestanas } from './Pestanas'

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
    etiqueta: '',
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
    : [...deCategorias, ...colecciones.tarjetas]

  if (tarjetas.length === 0) return null

  const nombres = Array.from(new Set(tarjetas.map((t) => t.grupo)))
  const grupos = nombres.map((nombre, i) => ({
    id: `g${i}`,
    titulo: nombre,
    contenido: (
      <CarruselEnfoque
        tarjetas={tarjetas
          .filter((t) => t.grupo === nombre)
          .map((t) => ({
            alt: t.imagen?.alt || t.titulo,
            etiqueta: t.etiqueta,
            fondo: t.fondo,
            href: t.href,
            id: t.id,
            src: t.imagen?.url ? getMediaUrl(t.imagen.url, t.imagen.updatedAt) : null,
            texto: t.texto,
            titulo: t.titulo,
          }))}
      />
    ),
  }))

  return (
    <section aria-labelledby="categorias-titulo" className="scroll-mt-20 py-16 md:py-28" id="categorias">
      <div className="container">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em]">
            {colecciones.etiqueta}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl" id="categorias-titulo">
            {colecciones.titulo} <em className="italic">{colecciones.tituloCursiva}</em>
          </h2>
        </div>

        <Pestanas grupos={grupos} label="Grupos de colecciones" />
      </div>
    </section>
  )
}
