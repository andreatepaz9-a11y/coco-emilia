import React from 'react'

import type { Media, Product } from '@/payload-types'

import { isSoldOut } from '@/utilities/soldOut'
import { ProductCard } from './ProductCard'

export const imageUrl = (image: number | Media | null | undefined) =>
  image && typeof image === 'object' ? (image.url ?? null) : null

export const ProductGrid: React.FC<{ products: Product[]; compact?: boolean }> = ({
  products,
  compact,
}) => {
  const ancho =
    products.length === 1
      ? 'w-full max-w-[19rem]'
      : 'w-[calc((100%-0.75rem)/2)] md:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4.5rem)/4)]'

  return (
    // Centrado: con pocos productos no queda media página vacía
    <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-3 gap-y-10 md:gap-x-6">
      {products.map((product) => {
        const main = imageUrl(product.images?.[0]?.image)
        if (!main) return null

        return (
          <li className={ancho} key={product.id}>
            <ProductCard
              compact={compact}
              badge={isSoldOut(product) ? 'Agotado' : (product.badge ?? undefined)}
              compareAtPrice={product.compareAtPrice ?? undefined}
              hoverImage={imageUrl(product.images?.[1]?.image) ?? undefined}
              href={product.slug ? `/producto/${product.slug}` : undefined}
              image={main}
              imageAlt={product.title}
              name={product.title}
              price={product.price}
              sizes={product.sizes ?? undefined}
            />
          </li>
        )
      })}
    </ul>
  )
}
