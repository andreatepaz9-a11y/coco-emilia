import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description: 'Moda y accesorios con envíos a toda Guatemala. Haz tu pedido por Instagram o contáctanos por WhatsApp.',
  images: [
    {
      url: `${getServerSideURL()}/brand/compartir.jpg`,
    },
  ],
  siteName: 'Coco Emilia',
  title: 'Coco Emilia',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
