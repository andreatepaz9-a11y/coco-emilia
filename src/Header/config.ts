import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Menú superior',
  admin: {
    group: 'Diseño del sitio',
    description: 'Aviso de arriba e icono de Instagram. Las colecciones del menú salen de Tienda → Categorías, en el orden que les pongas.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'mostrarAviso',
      type: 'checkbox',
      label: 'Mostrar el aviso de arriba',
      defaultValue: true,
    },
    {
      name: 'avisoTexto',
      type: 'text',
      label: 'Texto del aviso (después sale @tu_usuario)',
      defaultValue: 'Síguenos en Instagram',
    },
    {
      name: 'mostrarInstagram',
      type: 'checkbox',
      label: 'Mostrar el icono de Instagram en el menú',
      defaultValue: true,
    },
    {
      name: 'navItems',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 6,
      admin: {
        // La tienda arma estos enlaces sola; se conserva para no borrar datos
        hidden: true,
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
