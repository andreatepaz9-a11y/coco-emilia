'use client'
import { cn } from '@/utilities/ui'
import { Instagram } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'

import { sameColor } from '@/utilities/colorSwatches'
import { formatList } from '@/utilities/formatList'

import { ColorSwatches } from './ColorSwatches'
import { IMAGE_QUALITY } from '@/utilities/imageQuality'
import { INSTAGRAM_DM_URL } from '@/utilities/instagram'

export type ProductCardProps = {
  href?: string
  name: string
  price: number
  compareAtPrice?: number
  category: string
  image: string
  imageAlt: string
  hoverImage?: string
  badge?: 'Nuevo' | 'Oferta'
  /** Descripción corta. Ej.: "Anillo con diamante" */
  description?: string
  /** Ej.: ["rosa", "amarillo", "café"] */
  colors?: string[]
  /** Foto que corresponde a cada color; al elegir el color, la tarjeta muestra esa foto */
  colorImages?: { color: string; image: string }[]
  /** Ej.: ["5", "6", "7"] o ["S", "M", "L"] */
  sizes?: string[]
  /** Versión reducida: solo foto, nombre y precio */
  compact?: boolean
  className?: string
}

// La tienda vende solo en Guatemala, en quetzales
const STORE_CURRENCY = 'GTQ'

const formatPrice = (value: number) =>
  new Intl.NumberFormat('es-GT', { style: 'currency', currency: STORE_CURRENCY }).format(value)

const sizesText = (sizes: string[]) =>
  sizes.length === 1 ? `Talla ${sizes[0]}` : `Tallas ${formatList(sizes)}`

export const ProductCard: React.FC<ProductCardProps> = ({
  href,
  name,
  price,
  compareAtPrice,
  image,
  imageAlt,
  hoverImage,
  badge,
  colors,
  colorImages,
  sizes,
  compact,
  className,
}) => {
  const [selectedColor, setSelectedColor] = useState<string | null>(null)

  // Foto del color elegido; si ese color no tiene foto propia, se queda la principal
  const colorImage = selectedColor
    ? colorImages?.find((item) => sameColor(item.color, selectedColor))?.image
    : undefined
  const mainImage = colorImage ?? image
  const showHover = Boolean(hoverImage) && !colorImage

  const toggleColor = (color: string) =>
    setSelectedColor((current) => (current && sameColor(current, color) ? null : color))

  return (
    <article className={cn('group flex h-full flex-col text-center', className)}>
      <div className="relative flex flex-1 flex-col">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-rosa-suave">
          <Image
            alt={imageAlt}
            className={cn(
              'object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none',
              showHover && 'group-hover:opacity-0 group-focus-within:opacity-0',
            )}
            fill
            key={mainImage}
            quality={IMAGE_QUALITY}
            sizes="(min-width: 1024px) 18rem, 80vw"
            src={mainImage}
          />
          {showHover && hoverImage && (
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
            <span className="absolute left-2 top-2 rounded-full bg-white/95 px-3 py-1 text-[0.625rem] font-medium uppercase tracking-[0.1em] text-verde">
              {badge}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-sm font-medium md:text-base">
          {/* El enlace se extiende sobre la foto y el nombre; los colores quedan por encima (z-10) */}
          {href ? (
            <Link className="after:absolute after:inset-0" href={href}>
              {name}
            </Link>
          ) : (
            name
          )}
        </h3>
        <p className="mt-0.5 flex items-baseline justify-center gap-2 text-sm tabular-nums">
          <span>{formatPrice(price)}</span>
          {compareAtPrice && (
            <span className="text-muted-foreground line-through">
              <span className="sr-only">Precio anterior </span>
              {formatPrice(compareAtPrice)}
            </span>
          )}
        </p>
        {!compact && sizes && sizes.length > 0 && (
          <p className="mt-0.5 text-xs text-muted-foreground">{sizesText(sizes)}</p>
        )}
        {!compact && colors && colors.length > 0 && (
          <div className="mt-2 flex justify-center">
            <ColorSwatches colors={colors} onSelect={toggleColor} selected={selectedColor} />
          </div>
        )}
        <p aria-live="polite" className="text-xs capitalize">
          {selectedColor ? `Color: ${selectedColor}` : null}
        </p>
      </div>

      {!compact && (
        <a
          aria-label={`Pedir ${name} por Instagram (se abre en una pestaña nueva)`}
          className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-full bg-verde text-xs font-medium uppercase tracking-[0.1em] text-white"
          href={INSTAGRAM_DM_URL}
          rel="noopener noreferrer"
          target="_blank"
        >
          <Instagram aria-hidden="true" className="size-4" />
          Pedir
        </a>
      )}
    </article>
  )
}
