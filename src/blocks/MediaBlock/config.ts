import type { Block } from 'payload'

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  interfaceName: 'MediaBlock',
  labels: { singular: 'Foto o video', plural: 'Fotos o videos' },
  fields: [
    {
      name: 'media',
      label: 'Foto o video',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
  ],
}
