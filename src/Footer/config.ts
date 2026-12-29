import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Pie de página',
  admin: {
    group: 'Diseño del sitio',
    description: 'Frase, enlaces y texto final del pie. Para agregar una página aquí, marca "Mostrar en el menú" en esa página.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'frase',
      type: 'text',
      label: 'Frase debajo del logo',
      defaultValue: 'Tu estilo, con mucho cariño',
    },
    {
      name: 'mostrarInstagram',
      type: 'checkbox',
      label: 'Mostrar el enlace a Instagram',
      defaultValue: true,
    },
    {
      name: 'textoContacto',
      type: 'text',
      label: 'Nombre del enlace de contacto (abre WhatsApp)',
      defaultValue: 'Contacto',
    },
    {
      name: 'textoFinal',
      type: 'text',
      label: 'Texto final (después del año)',
      defaultValue: 'Coco Emilia. Todos los derechos reservados.',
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
          RowLabel: '@/Footer/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
