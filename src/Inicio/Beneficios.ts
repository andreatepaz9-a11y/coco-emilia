import type { Block } from 'payload'

export const iconosBeneficios = [
  { label: 'Camión (envíos)', value: 'camion' },
  { label: 'Regalo', value: 'regalo' },
  { label: 'Banco (transferencia)', value: 'banco' },
  { label: 'Paquete', value: 'paquete' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'Corazón', value: 'corazon' },
  { label: 'Reloj', value: 'reloj' },
  { label: 'Escudo (seguridad)', value: 'escudo' },
  { label: 'Chispas', value: 'chispas' },
  { label: 'Ubicación', value: 'ubicacion' },
] as const

export const Beneficios: Block = {
  slug: 'beneficios',
  labels: { singular: 'Franja de beneficios', plural: 'Franjas de beneficios' },
  fields: [
    {
      name: 'titulo',
      type: 'text',
      label: 'Título (opcional)',
      defaultValue: 'Compra fácil y segura',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Beneficios',
      labels: { singular: 'Beneficio', plural: 'Beneficios' },
      minRows: 1,
      maxRows: 6,
      admin: { initCollapsed: true },
      defaultValue: [
        { icono: 'camion', texto: 'Envíos a toda Guatemala', detalle: '' },
        { icono: 'regalo', texto: 'Empaque para regalo', detalle: '' },
        { icono: 'chispas', texto: 'Regalos especiales', detalle: '' },
        { icono: 'banco', texto: 'Pago por transferencia', detalle: '' },
      ],
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'icono',
              type: 'select',
              label: 'Icono',
              defaultValue: 'camion',
              options: [...iconosBeneficios],
              admin: { width: '40%' },
            },
            { name: 'texto', type: 'text', label: 'Texto', required: true, admin: { width: '60%' } },
          ],
        },
        {
          name: 'detalle',
          type: 'text',
          label: 'Línea pequeña (opcional)',
          admin: { description: 'Ej: "Cotiza tu envío por Instagram".' },
        },
      ],
    },
  ],
}
