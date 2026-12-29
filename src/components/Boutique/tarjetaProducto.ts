import type { Product } from '@/payload-types'

import type { TarjetaProducto } from './CarruselProductos'
import { imageUrl } from './ProductGrid'

const precio = (value: number) =>
  new Intl.NumberFormat('es-GT', { style: 'currency', currency: 'GTQ' }).format(value)

// Los productos sin foto no se muestran en los carruseles
export const tarjetasDe = (products: Product[]): TarjetaProducto[] =>
  products.flatMap((p) => {
    const imagen = imageUrl(p.images?.[0]?.image)
    if (!imagen) return []
    return [
      {
        categoria: typeof p.category === 'object' ? p.category.title : '',
        href: `/producto/${p.slug}`,
        id: p.id,
        imagen,
        nombre: p.title,
        precio: precio(p.price),
      },
    ]
  })
