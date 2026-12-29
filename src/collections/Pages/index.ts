import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { FormBlock } from '../../blocks/Form/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { hero } from '@/heros/config'
import { camposInicio } from '@/Inicio/campos'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  labels: { singular: 'Página', plural: 'Páginas' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    group: 'Contenido',
    description:
      'Páginas de la tienda. La página "Home" es el inicio: ahí se edita la portada (Hero) y todas las secciones (Secciones). La sección de Instagram se edita en Diseño del sitio → Instagram. Las demás páginas se arman en la pestaña Contenido.',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Título de la página',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Portada',
        },
        {
          label: 'Secciones',
          admin: { condition: (data) => data?.slug === 'home' },
          fields: camposInicio,
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Bloques de la página',
              labels: { singular: 'Bloque', plural: 'Bloques' },
              blocks: [CallToAction, Content, MediaBlock, Archive, FormBlock],
              required: true,
              admin: {
                initCollapsed: true,
                condition: (data) => data?.slug !== 'home',
              },
            },
          ],
          label: 'Contenido',
          admin: { condition: (data) => data?.slug !== 'home' },
        },
        {
          name: 'meta',
          label: 'Buscadores (Google)',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Fecha de publicación',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'mostrarEnMenu',
      type: 'checkbox',
      label: 'Mostrar en el menú',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Agrega un enlace a esta página en el pie de página y en el menú del celular.',
        condition: (data) => data?.slug !== 'home',
      },
    },
    {
      name: 'etiquetaMenu',
      type: 'text',
      label: 'Nombre en el menú',
      admin: {
        position: 'sidebar',
        description: 'Opcional. Si lo dejas vacío usa el título de la página.',
        condition: (data) => data?.slug !== 'home' && !!data?.mostrarEnMenu,
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
