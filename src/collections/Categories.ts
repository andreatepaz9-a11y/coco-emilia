import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { slugField } from 'payload'
import { categoryGroups } from './categoryGroups'
import { revalidateCategory, revalidateCategoryDelete } from './revalidateCategory'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Categoría', plural: 'Categorías' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    group: 'Tienda',
    useAsTitle: 'title',
    defaultColumns: ['title', 'group', 'order', 'slug'],
  },
  defaultSort: 'order',
  hooks: {
    afterChange: [revalidateCategory],
    afterDelete: [revalidateCategoryDelete],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Imagen',
      relationTo: 'media',
      admin: { description: 'Sin imagen, la tarjeta muestra un bloque de color con el nombre.' },
    },
    {
      name: 'descripcion',
      type: 'textarea',
      label: 'Descripción corta',
      admin: { description: 'Sale debajo de la foto en el carrusel de colecciones del inicio.' },
    },
    {
      name: 'proximamente',
      type: 'checkbox',
      label: 'Próximamente',
      defaultValue: false,
      admin: {
        description:
          'Márcalo si la colección todavía no está lista: se anuncia como "Próximamente" y no muestra productos.',
      },
    },
    {
      name: 'group',
      type: 'select',
      label: 'Grupo',
      defaultValue: 'ropa',
      index: true,
      options: categoryGroups.map(({ id, label }) => ({ label, value: id })),
    },
    {
      name: 'order',
      type: 'number',
      label: 'Orden',
      defaultValue: 0,
      index: true,
      admin: { description: 'Más bajo aparece primero dentro de su grupo.' },
    },
    slugField({
      position: undefined,
    }),
  ],
}
