import React from 'react'

import { categoryHref, getCategories } from '@/utilities/getCategories'
import type { Media } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { getPaginasMenu } from '@/utilities/getPaginasMenu'

import { HeaderClient } from './Component.client'

const fotoDe = (imagen: number | Media | null | undefined) =>
  typeof imagen === 'object' && imagen?.url ? getMediaUrl(imagen.url, imagen.updatedAt) : null

export async function Header() {
  const [categories, paginas, ajustes] = await Promise.all([
    getCategories(),
    getPaginasMenu(),
    getCachedGlobal('header')(),
  ])

  return (
    <HeaderClient
      aviso={
        ajustes.mostrarAviso === false ? null : ajustes.avisoTexto || 'Síguenos en Instagram'
      }
      mostrarInstagram={ajustes.mostrarInstagram !== false}
      paginas={paginas}
      categories={categories.map((category) => ({
        href: categoryHref(category),
        id: category.id,
        title: category.title,
        imagen: fotoDe(category.image),
        proximamente: Boolean(category.proximamente),
      }))}
    />
  )
}
