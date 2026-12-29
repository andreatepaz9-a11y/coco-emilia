import type { Block } from 'payload'

export const Preguntas: Block = {
  slug: 'preguntas',
  labels: { singular: 'Preguntas frecuentes', plural: 'Preguntas frecuentes' },
  fields: [
    { name: 'titulo', type: 'text', label: 'Título', defaultValue: 'Preguntas frecuentes' },
    {
      name: 'items',
      type: 'array',
      label: 'Preguntas',
      labels: { singular: 'Pregunta', plural: 'Preguntas' },
      minRows: 1,
      maxRows: 12,
      admin: { initCollapsed: true },
      defaultValue: [
        {
          pregunta: '¿Cómo hago un pedido?',
          respuesta:
            'Toma una captura de la prenda que te guste y envíanosla por mensaje directo en Instagram. Allí te confirmamos talla y disponibilidad.',
        },
        { pregunta: '¿Hacen envíos?', respuesta: 'Sí, hacemos envíos a toda Guatemala.' },
        { pregunta: '¿Cómo puedo pagar?', respuesta: 'Por transferencia bancaria.' },
        {
          pregunta: '¿Tienen empaque para regalo?',
          respuesta:
            'Sí. El empaque de regalo se compra aparte. Cuéntanos que tu pedido es para regalo cuando nos escribas.',
        },
      ],
      fields: [
        { name: 'pregunta', type: 'text', label: 'Pregunta', required: true },
        { name: 'respuesta', type: 'textarea', label: 'Respuesta', required: true },
      ],
    },
  ],
}
