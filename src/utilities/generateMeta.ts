import type { Metadata } from 'next'

import type { Media, Page, Post, Config } from '../payload-types'

import { mergeOpenGraph } from './mergeOpenGraph'
import { getServerSideURL } from './getURL'

const getImageURL = (image?: Media | Config['db']['defaultIDType'] | null) => {
  const serverUrl = getServerSideURL()

  let url = serverUrl + '/brand/compartir.jpg'

  if (image && typeof image === 'object' && 'url' in image) {
    const ogUrl = image.sizes?.og?.url

    url = ogUrl ? serverUrl + ogUrl : serverUrl + image.url
  }

  return url
}

export const generateMeta = async (args: {
  doc: Partial<Page> | Partial<Post> | null
}): Promise<Metadata> => {
  const { doc } = args

  // El inicio se comparte siempre con el logo
  const ogImage = getImageURL(doc?.slug === 'home' ? null : doc?.meta?.image)

  // Igual que el título: se ignora la descripción en inglés de la plantilla
  const descripcion = doc?.meta?.description?.includes('built with Payload')
    ? undefined
    : doc?.meta?.description || undefined

  // Ignora el título de la plantilla que quedó guardado en algunas páginas
  const propio = doc?.meta?.title?.replace(/\|?\s*Payload Website Template/g, '').trim()
  const title = propio && propio !== 'Coco Emilia' ? `${propio} | Coco Emilia` : 'Coco Emilia'

  return {
    ...(descripcion ? { description: descripcion } : {}),
    openGraph: mergeOpenGraph({
      ...(descripcion ? { description: descripcion } : {}),
      images: ogImage
        ? [
            {
              url: ogImage,
            },
          ]
        : undefined,
      title,
      url: Array.isArray(doc?.slug) ? doc?.slug.join('/') : '/',
    }),
    title,
  }
}
