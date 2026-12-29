import type { Block } from 'payload'

export const ComoComprar: Block = {
  slug: 'comoComprar',
  labels: { singular: 'Cómo comprar', plural: 'Cómo comprar' },
  fields: [
    { name: 'titulo', type: 'text', label: 'Título', defaultValue: '¿Cómo comprar' },
    { name: 'tituloCursiva', type: 'text', label: 'Título (parte en cursiva)', defaultValue: 'en Coco Emilia?' },
    {
      name: 'imagen',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagen (opcional)',
      admin: { description: 'Foto al lado de los pasos. Si no pones ninguna, los pasos ocupan todo el ancho.' },
    },
    {
      name: 'pasos',
      type: 'array',
      label: 'Pasos',
      labels: { singular: 'Paso', plural: 'Pasos' },
      minRows: 1,
      maxRows: 6,
      admin: { initCollapsed: true },
      defaultValue: [
        {
          titulo: 'Elige',
          cursiva: 'tu prenda',
          texto: 'Mira el catálogo y escoge lo que más te guste. Toma una captura de pantalla del producto.',
        },
        {
          titulo: 'Envíanos',
          cursiva: 'la captura',
          texto: 'Presiona el botón "Pedir por Instagram" y mándanos la captura por mensaje directo.',
        },
        {
          titulo: 'Cuéntanos',
          cursiva: 'qué tipo de pedido es',
          texto: 'Dinos si es un pedido normal o para regalo, y te confirmamos talla, disponibilidad y envío.',
        },
        {
          titulo: 'Empaque',
          cursiva: 'de regalo',
          texto: 'Si es para regalo, el empaque especial se compra aparte, con un costo extra.',
        },
      ],
      fields: [
        { name: 'titulo', type: 'text', label: 'Título', required: true },
        { name: 'cursiva', type: 'text', label: 'Título (parte en cursiva)' },
        { name: 'texto', type: 'textarea', label: 'Descripción' },
      ],
    },
    { name: 'botonTexto', type: 'text', label: 'Texto del botón', defaultValue: 'Pedir por Instagram' },
  ],
}
