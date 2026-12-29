import React from 'react'

import { categoryHref, getCategories } from '@/utilities/getCategories'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getPaginasMenu } from '@/utilities/getPaginasMenu'

import { HeaderClient } from './Component.client'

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
      }))}
    />
  )
}
