import type { Block } from 'payload'

export const FotoProductos: Block = {
  slug: 'fotoProductos',
  labels: { singular: 'Foto y productos', plural: 'Foto y productos' },
  fields: [
    {
      name: 'filas',
      type: 'array',
      label: 'Filas',
      labels: { singular: 'Fila', plural: 'Filas' },
      minRows: 1,
      maxRows: 4,
      admin: {
        initCollapsed: true,
        description: 'Cada fila es media foto grande y media de productos. Los lados se alternan solos.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'titulo', type: 'text', label: 'Título', required: true, admin: { width: '50%' } },
            { name: 'tituloCursiva', type: 'text', label: 'Parte en cursiva', admin: { width: '50%' } },
          ],
        },
        { name: 'texto', type: 'text', label: 'Frase corta (opcional)' },
        { name: 'foto', type: 'upload', relationTo: 'media', label: 'Foto grande', required: true },
        {
          name: 'categorias',
          type: 'relationship',
          relationTo: 'categories',
          hasMany: true,
          required: true,
          label: 'Mostrar productos de estas categorías',
        },
        {
          name: 'fondo',
          type: 'select',
          label: 'Color de las tarjetas',
          defaultValue: 'rosa',
          options: [
            { label: 'Rosa', value: 'rosa' },
            { label: 'Crema', value: 'crema' },
          ],
        },
      ],
    },
  ],
}
