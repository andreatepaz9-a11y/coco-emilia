import type { Block, Field } from 'payload'

import { validarEnlace } from '@/utilities/enlaceSeguro'
import { colorBotonField } from '@/utilities/estiloBoton'

import { inicioDefaults as d } from './defaults'
import { Beneficios } from './Beneficios'
import { Cinta } from './Cinta'
import { ComoComprar } from './ComoComprar'
import { FotoProductos } from './FotoProductos'
import { Preguntas } from './Preguntas'
import { SeccionTexto } from './SeccionTexto'
import { seccionesFijas } from './secciones'

const titulo = (defaults: { titulo: string; tituloCursiva: string }): Field[] => [
  {
    type: 'row',
    fields: [
      {
        name: 'titulo',
        type: 'text',
        label: 'Título',
        defaultValue: defaults.titulo,
        admin: { width: '50%' },
      },
      {
        name: 'tituloCursiva',
        type: 'text',
        label: 'Parte en cursiva del título',
        defaultValue: defaults.tituloCursiva,
        admin: { width: '50%', description: 'Se escribe después del título, en letra cursiva.' },
      },
    ],
  },
]

const etiqueta = (defaultValue: string): Field => ({
  name: 'etiqueta',
  type: 'text',
  label: 'Texto pequeño sobre el título',
  defaultValue,
})

// Campos de la página de inicio: se editan en Páginas → Home → pestaña Secciones
export const camposInicio: Field[] = [
    {
      name: 'secciones',
      type: 'blocks',
      label: 'Secciones del inicio',
      labels: { singular: 'Sección', plural: 'Secciones' },
      admin: {
        initCollapsed: true,
        description:
          'Arrastra para cambiar el orden (la portada siempre va primero). Pulsa "Añadir Sección" para agregar una nueva. Las secciones fijas (Colecciones, Novedades, Historia, Instagram) se editan en las pestañas de abajo; "Texto con foto" se puede añadir las veces que quieras y se edita aquí mismo.',
      },
      blocks: [
        ...seccionesFijas.map(
          ({ id, label }): Block => ({
            slug: id,
            labels: { singular: label, plural: label },
            fields: [
              {
                name: 'nota',
                type: 'ui',
                admin: { components: { Field: '@/Inicio/NotaSeccionFija#NotaSeccionFija' } },
              },
            ],
          }),
        ),
        SeccionTexto,
        Beneficios,
        Cinta,
        ComoComprar,
        FotoProductos,
        Preguntas,
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          name: 'colecciones',
          label: 'Colecciones',
          fields: [
            etiqueta(d.colecciones.etiqueta),
            ...titulo(d.colecciones),
            {
              type: 'row',
              fields: [
                {
                  name: 'nombreRopa',
                  type: 'text',
                  label: 'Nombre de la pestaña de Ropa',
                  defaultValue: 'Ropa',
                  admin: { width: '33%' },
                },
                {
                  name: 'nombreKids',
                  type: 'text',
                  label: 'Nombre de la pestaña de Kids',
                  defaultValue: 'Kids',
                  admin: { width: '33%' },
                },
                {
                  name: 'nombreAccesorios',
                  type: 'text',
                  label: 'Nombre de la pestaña de Accesorios',
                  defaultValue: 'Accesorios',
                  admin: { width: '33%' },
                },
              ],
            },
            {
              name: 'modo',
              type: 'radio',
              label: 'Qué tarjetas mostrar',
              defaultValue: 'categorias',
              options: [
                { label: 'Mis Categorías + las tarjetas que yo agregue', value: 'categorias' },
                { label: 'Solo las tarjetas que yo arme', value: 'manual' },
              ],
              admin: {
                description:
                  'Con la primera opción las categorías salen solas en sus pestañas (Ropa, Kids, Accesorios) y las tarjetas de abajo se suman, por ejemplo para una pestaña "Ofertas".',
              },
            },
            {
              name: 'tarjetas',
              type: 'array',
              label: 'Tarjetas',
              labels: { singular: 'Tarjeta', plural: 'Tarjetas' },
              maxRows: 16,
              admin: {
                initCollapsed: true,
                description:
                  'Se agrupan en pestañas según el campo "Pestaña". Salen en este orden; arrastra para cambiarlo.',
                components: { RowLabel: '@/Inicio/TarjetaRowLabel#TarjetaRowLabel' },
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'titulo', type: 'text', label: 'Título', required: true, admin: { width: '50%' } },
                    {
                      name: 'etiqueta',
                      type: 'text',
                      label: 'Etiqueta (opcional)',
                      admin: { width: '50%', description: 'Ej: "-20%" u "Oferta". Sale como un sello.' },
                    },
                  ],
                },
                { name: 'texto', type: 'textarea', label: 'Texto corto (opcional)' },
                {
                  name: 'grupo',
                  type: 'text',
                  label: 'Pestaña',
                  defaultValue: 'Colecciones',
                  admin: {
                    description:
                      'Nombre de la pestaña donde sale (ej: "Ofertas", o "Kids" para sumarla a esa pestaña). Escríbelo igual en todas las tarjetas del mismo grupo.',
                  },
                },
                {
                  name: 'enlace',
                  type: 'text',
                  label: 'A dónde lleva',
                  required: true,
                  validate: validarEnlace,
                  admin: { description: 'Ej: /coleccion/moda, /ofertas o #novedades.' },
                },
                { name: 'imagen', type: 'upload', relationTo: 'media', label: 'Foto (opcional)' },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'fondo',
                      type: 'select',
                      label: 'Color si no hay foto',
                      defaultValue: 'rosa',
                      options: [
                        { label: 'Rosa', value: 'rosa' },
                        { label: 'Crema', value: 'crema' },
                        { label: 'Verde', value: 'verde' },
                      ],
                      admin: { width: '100%' },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'novedades',
          label: 'Novedades',
          fields: [
            {
              name: 'mostrar',
              type: 'checkbox',
              label: 'Mostrar esta sección',
              defaultValue: d.novedades.mostrar,
            },
            etiqueta(d.novedades.etiqueta),
            ...titulo(d.novedades),
            {
              name: 'modo',
              type: 'radio',
              label: 'Qué productos mostrar',
              defaultValue: 'ultimos',
              options: [
                { label: 'Los últimos que suba', value: 'ultimos' },
                { label: 'Elegirlos yo', value: 'manual' },
              ],
            },
            {
              name: 'cantidad',
              type: 'number',
              label: 'Cuántos productos mostrar',
              defaultValue: d.novedades.cantidad,
              min: 1,
              max: 12,
              admin: {
                description: 'Se muestran los últimos productos que subas.',
                condition: (_, siblingData) => siblingData?.modo !== 'manual',
              },
            },
            {
              name: 'productos',
              type: 'relationship',
              relationTo: 'products',
              hasMany: true,
              maxRows: 12,
              label: 'Productos elegidos',
              admin: {
                description: 'Salen en el mismo orden en que los pongas (arrastra para cambiarlo).',
                condition: (_, siblingData) => siblingData?.modo === 'manual',
              },
            },
          ],
        },
        {
          name: 'historia',
          label: 'Nuestra historia',
          fields: [
            {
              name: 'mostrar',
              type: 'checkbox',
              label: 'Mostrar esta sección',
              defaultValue: d.historia.mostrar,
            },
            etiqueta(d.historia.etiqueta),
            ...titulo(d.historia),
            {
              name: 'texto',
              type: 'textarea',
              label: 'Texto',
              defaultValue: d.historia.texto,
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'botonTexto',
                  type: 'text',
                  label: 'Texto del botón',
                  defaultValue: d.historia.botonTexto,
                  admin: { width: '50%' },
                },
                {
                  name: 'botonEnlace',
                  validate: validarEnlace,
                  type: 'text',
                  label: 'Enlace del botón',
                  defaultValue: d.historia.botonEnlace,
                  admin: {
                    width: '50%',
                    description: 'Si lo dejas vacío abre el WhatsApp de la tienda.',
                  },
                },
              ],
            },
            colorBotonField('borde'),
          ],
        },
      ],
    },
]
