import type { Metadata } from 'next'

import configPromise from '@payload-config'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import React from 'react'

import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/utilities/instagram'
import { ProductGrid } from '@/components/Boutique/ProductGrid'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

type Args = {
  params: Promise<{ categoria: string }>
}

const getCategory = async (slug: string) => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'categories',
    limit: 1,
    pagination: false,
    where: { slug: { equals: slug } },
  })
  return docs[0]
    ? { id: docs[0].id, name: docs[0].title, comingSoon: Boolean(docs[0].proximamente) }
    : null
}

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({ collection: 'categories', limit: 100, pagination: false })
  return docs.flatMap((category) => (category.slug ? [{ categoria: category.slug }] : []))
}

export default async function Page({ params: paramsPromise }: Args) {
  const { categoria } = await paramsPromise
  const category = await getCategory(categoria)
  if (!category) notFound()

  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'products',
    depth: 1,
    limit: 48,
    overrideAccess: false,
    pagination: false,
    sort: '-createdAt',
    where: { category: { equals: category.id } },
  })

  return (
    <div className="container pb-16 pt-5 md:pb-24 md:pt-8">
      <header className="mb-8 rounded-xl bg-rosa-suave px-5 py-8 text-center md:mb-12 md:py-12">
        <nav aria-label="Ruta de navegación" className="mb-2 text-[0.6875rem] uppercase tracking-[0.14em]">
          <Link className="underline-offset-4 hover:underline" href="/">
            Inicio
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{category.name}</span>
        </nav>
        <h1 className="font-serif text-4xl md:text-5xl">{category.name}</h1>
      </header>

      {category.comingSoon ? (
        <div className="mx-auto max-w-xl text-center">
          <p className="font-serif text-3xl md:text-4xl">Próximamente</p>
          <p className="mt-3 text-base leading-relaxed">
            Estamos preparando esta colección. Síguenos en Instagram{' '}
            <a
              className="font-medium underline underline-offset-4 hover:no-underline"
              href={INSTAGRAM_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              @{INSTAGRAM_HANDLE}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>{' '}
            para verla primero.
          </p>
        </div>
      ) : docs.length > 0 ? (
        <ProductGrid products={docs} />
      ) : (
        <div className="mx-auto max-w-xl text-center">
          <p className="text-lg leading-relaxed">
            Estamos preparando esta colección. Mientras tanto, puedes ver las novedades en nuestro
            Instagram{' '}
            <a
              className="font-medium underline underline-offset-4 hover:no-underline"
              href={INSTAGRAM_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              @{INSTAGRAM_HANDLE}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
            .
          </p>
        </div>
      )}

      <p className="mt-12 text-center">
        <Link
          className="inline-flex min-h-11 items-center rounded-full border border-verde px-7 text-xs font-medium uppercase tracking-[0.1em]"
          href="/#categorias"
        >
          Ver otras colecciones
        </Link>
      </p>
    </div>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { categoria } = await paramsPromise
  const category = await getCategory(categoria)
  const title = category ? `${category.name} | Coco Emilia` : 'Colección | Coco Emilia'
  const description = 'Moda y accesorios con envíos a toda Guatemala. Haz tu pedido por Instagram o contáctanos por WhatsApp.'
  return { title, description, openGraph: mergeOpenGraph({ title, description }) }
}
