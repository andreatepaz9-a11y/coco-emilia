import type { Block } from 'payload'

export const Cinta: Block = {
  slug: 'cinta',
  labels: { singular: 'Cinta de mensajes', plural: 'Cintas de mensajes' },
  fields: [
    {
      name: 'mensajes',
      type: 'array',
      label: 'Mensajes',
      labels: { singular: 'Mensaje', plural: 'Mensajes' },
      minRows: 1,
      maxRows: 8,
      admin: {
        initCollapsed: true,
        description: 'Se mueven de lado a lado, uno tras otro, en una franja delgada.',
      },
      defaultValue: [
        { texto: 'Envíos a toda Guatemala' },
        { texto: 'Compra por Instagram' },
        { texto: 'Empaque para regalo' },
        { texto: 'Pago por transferencia' },
      ],
      fields: [{ name: 'texto', type: 'text', label: 'Mensaje', required: true }],
    },
  ],
}
