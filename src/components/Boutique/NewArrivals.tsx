import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'

import { getInicio } from '@/utilities/getInicio'

import { NovedadesRevista } from './NovedadesRevista'
import { tarjetasDe } from './tarjetaProducto'

export const NewArrivals: React.FC = async () => {
  const { novedades } = await getInicio()
  if (!novedades.mostrar) return null

  const payload = await getPayload({ config: configPromise })

  const base = { collection: 'products', depth: 1, overrideAccess: false, pagination: false } as const

  let docs
  if (novedades.manual) {
    if (novedades.productos.length === 0) return null
    const encontrados = (
      await payload.find({ ...base, where: { id: { in: novedades.productos } } })
    ).docs
    docs = novedades.productos
      .map((id) => encontrados.find((p) => p.id === id))
      .filter((p) => !!p)
  } else {
    docs = (await payload.find({ ...base, limit: novedades.cantidad, sort: '-createdAt' })).docs
  }

  if (docs.length === 0) return null

  return (
    <section
      aria-labelledby="novedades-titulo"
      className="scroll-mt-20 py-16 md:py-24"
      id="novedades"
    >
      <NovedadesRevista
        productos={tarjetasDe(docs)}
        titulo={novedades.titulo}
        tituloCursiva={novedades.tituloCursiva}
      />
    </section>
  )
}
