import { cn } from '@/utilities/ui'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { formatList } from '@/utilities/formatList'
import { IMAGE_QUALITY } from '@/utilities/imageQuality'

export type ProductCardProps = {
  href?: string
  name: string
  price: number
  compareAtPrice?: number
  image: string
  imageAlt: string
  hoverImage?: string
  badge?: 'Nuevo' | 'Oferta' | 'Agotado'
  /** Ej.: ["5", "6", "7"] o ["S", "M", "L"] */
  sizes?: string[]
  /** Versión reducida: sin botón */
  compact?: boolean
  className?: string
}

// La tienda vende solo en Guatemala, en quetzales
const formatPrice = (value: number) =>
  new Intl.NumberFormat('es-GT', { style: 'currency', currency: 'GTQ' }).format(value)

// Toda la tarjeta lleva a la página del producto, donde están tallas, colores y el pedido
export const ProductCard: React.FC<ProductCardProps> = ({
  href,
  name,
  price,
  compareAtPrice,
  image,
  imageAlt,
  hoverImage,
  badge,
  sizes,
  compact,
  className,
}) => (
  <article className={cn('flex h-full flex-col text-center', className)}>
    <div className="group relative flex flex-1 flex-col">
    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-rosa-suave">
      <Image
        alt={imageAlt}
        className={cn(
          'object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none',
          badge === 'Agotado' && 'opacity-60',
          hoverImage && 'group-hover:opacity-0 group-focus-within:opacity-0',
        )}
        fill
        quality={IMAGE_QUALITY}
        sizes="(min-width: 1024px) 18rem, 80vw"
        src={image}
      />
      {hoverImage && (
        <Image
          alt=""
          aria-hidden="true"
          className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
          fill
          quality={IMAGE_QUALITY}
          sizes="(min-width: 1024px) 18rem, 80vw"
          src={hoverImage}
        />
      )}

      {badge && (
        <span
          className={cn(
            'absolute left-2 top-2 rounded-full px-3 py-1 text-[0.625rem] font-medium uppercase tracking-[0.1em]',
            badge === 'Agotado' ? 'bg-[#141414] text-white' : 'bg-white/95 text-verde',
          )}
        >
          {badge}
        </span>
      )}
    </div>

    <h3 className="mt-3 text-sm font-medium md:text-base">
      {/* El enlace se extiende sobre toda la tarjeta */}
      {href ? (
        <Link className="after:absolute after:inset-0" href={href}>
          {name}
        </Link>
      ) : (
        name
      )}
    </h3>
    <p
      className={cn(
        'mt-0.5 flex items-baseline justify-center gap-2 text-sm tabular-nums',
        badge === 'Agotado' && 'text-muted-foreground',
      )}
    >
      <span>{formatPrice(price)}</span>
      {compareAtPrice && (
        <span className="text-muted-foreground line-through">
          <span className="sr-only">Precio anterior </span>
          {formatPrice(compareAtPrice)}
        </span>
      )}
    </p>

      {!compact && badge !== 'Agotado' && sizes && sizes.length > 0 && (
        <p className="mt-0.5 text-xs text-muted-foreground">
          {sizes.length === 1 ? `Talla ${sizes[0]}` : `Tallas ${formatList(sizes)}`}
        </p>
      )}
      {!compact && href && (
        <span
          aria-hidden="true"
          className="mx-auto mt-2 inline-flex items-center rounded-full border border-[#e8a9ba] bg-rosa-suave px-4 py-1.5 text-xs font-medium transition-colors duration-200 group-hover:bg-rosa motion-reduce:transition-none"
        >
          Ver detalles
        </span>
      )}
    </div>
  </article>
)
