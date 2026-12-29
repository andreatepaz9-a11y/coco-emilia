import type { Metadata } from 'next'

import { Instagram } from 'lucide-react'
import configPromise from '@payload-config'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import { INSTAGRAM_DM_URL } from '@/utilities/instagram'
import {
  ColorGallery,
  ColorPicker,
  ProductColorProvider,
  type ProductPhoto,
} from '@/components/Boutique/ProductColors'
import { IconoCamion } from '@/components/Boutique/IconosAnimados'
import { imageUrl } from '@/components/Boutique/ProductGrid'
import { assignPhotoColors } from '@/utilities/colorSwatches'

type Args = {
  params: Promise<{ slug: string }>
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat('es-GT', { style: 'currency', currency: 'GTQ' }).format(value)

const queryProduct = cache(async (slug: string) => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'products',
    depth: 1,
    limit: 1,
    overrideAccess: false,
    pagination: false,
    where: { slug: { equals: slug } },
  })
  return docs[0] ?? null
})

const optionPills = (items: string[]) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li
        className="flex h-10 min-w-10 items-center justify-center rounded-full border border-input px-2 text-sm"
        key={item}
      >
        {item}
      </li>
    ))}
  </ul>
)

export default async function Page({ params: paramsPromise }: Args) {
  const { slug } = await paramsPromise
  const product = await queryProduct(decodeURIComponent(slug))
  if (!product) notFound()

  const category = typeof product.category === 'object' ? product.category : null
  const photos: ProductPhoto[] = assignPhotoColors(
    (product.images ?? []).map((item) => ({ color: item.color, url: imageUrl(item.image) })),
    product.colors ?? [],
  ).flatMap((photo, i) => {
    if (!photo.url) return []
    return [
      {
        url: photo.url,
        color: photo.color,
        alt: photo.color
          ? `${product.title}, color ${photo.color}`
          : i === 0
            ? product.title
            : `${product.title}, foto ${i + 1}`,
      },
    ]
  })

  return (
    <div className="container py-5 md:py-20">
      <nav aria-label="Ruta de navegación" className="mb-2 text-[0.6875rem] uppercase md:mb-8 md:text-xs tracking-[0.14em]">
        <Link className="underline-offset-4 hover:underline" href="/">
          Inicio
        </Link>
        <span aria-hidden="true"> / </span>
        {category && (
          <>
            <Link
              className="underline-offset-4 hover:underline"
              href={`/coleccion/${category.slug}`}
            >
              {category.title}
            </Link>
            <span aria-hidden="true"> / </span>
          </>
        )}
        <span aria-current="page">{product.title}</span>
      </nav>

      <ProductColorProvider>
        <div className="grid gap-4 md:grid-cols-[1.2fr_1fr] md:gap-16">
          {/* Fotos: al elegir un color, su foto pasa al primer lugar */}
          <ColorGallery photos={photos} />

          {/* Información: se queda a la vista al desplazarse en escritorio */}
          <div className="md:sticky md:top-32 md:w-full md:max-w-lg md:self-start">
            {category && (
              <p className="mb-3 hidden md:block text-[0.8125rem] font-medium uppercase tracking-[0.14em]">{category.title}</p>
            )}
            <h1 className="font-serif text-2xl leading-tight md:text-5xl">{product.title}</h1>

            <p className="mt-2 flex items-baseline gap-3 text-lg md:mt-6 md:text-xl tabular-nums">
              <span>{formatPrice(product.price)}</span>
              {product.compareAtPrice ? (
                <span className="text-base text-muted-foreground line-through">
                  <span className="sr-only">Precio anterior </span>
                  {formatPrice(product.compareAtPrice)}
                </span>
              ) : null}
              {product.badge && (
                <span className="rounded-full bg-rosa-suave px-3 py-1 text-xs font-medium uppercase tracking-[0.1em] text-verde">
                  {product.badge}
                </span>
              )}
            </p>

            {/* Si la descripción solo repite el nombre, no se muestra */}
            {product.description &&
              product.description.trim().toLowerCase() !== product.title.trim().toLowerCase() && (
                <p className="mt-2 text-sm leading-relaxed md:mt-4 md:text-base">
                  {product.description}
                </p>
              )}

            {/* Opciones, separadas con una línea */}
            <div className="mt-4 border-t border-border pt-1 md:mt-6 md:pt-2">
              {product.colors && product.colors.length > 0 && (
                <ColorPicker colors={product.colors} />
              )}

              {product.sizes && product.sizes.length > 0 && (
                <div className="mt-4 md:mt-6">
                  <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.18em]">
                    {product.sizes.length === 1 ? 'Talla disponible' : 'Tallas disponibles'}
                  </h2>
                  {optionPills(product.sizes)}
                </div>
              )}
            </div>

            <a
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-8 text-[0.8125rem] font-medium uppercase tracking-[0.1em] text-primary-foreground transition-colors duration-200 hover:bg-primary/90 md:mt-8"
              href={INSTAGRAM_DM_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Instagram aria-hidden="true" className="size-4" />
              Pedir por Instagram
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
            <p className="mt-3 text-center text-xs text-muted-foreground md:text-sm">
              Escríbenos y dinos el nombre del producto, el color y la talla.
            </p>

            {/* El mismo camioncito animado del inicio */}
            <div className="revelar visible mt-5 md:mt-6">
              <div className="flex items-center gap-4 rounded-xl bg-rosa-suave px-4 py-3">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-rosa">
                  <IconoCamion className="size-10" />
                </span>
                <p>
                  <span className="block font-serif text-lg leading-snug">
                    Envíos a toda Guatemala
                  </span>
                  <span className="block text-sm">Te lo mandamos a donde estés.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </ProductColorProvider>
    </div>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug } = await paramsPromise
  const product = await queryProduct(decodeURIComponent(slug))
  if (!product) return { title: 'Producto | Coco Emilia' }
  return {
    title: `${product.title} | Coco Emilia`,
    description: product.description ?? undefined,
  }
}
