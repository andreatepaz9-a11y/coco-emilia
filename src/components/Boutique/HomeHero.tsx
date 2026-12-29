import { Instagram } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

import { CMSLink } from '@/components/Link'
import { inicioDefaults } from '@/Inicio/defaults'
import type { Media, Page } from '@/payload-types'
import { IMAGE_QUALITY } from '@/utilities/imageQuality'
import { estiloBoton } from '@/utilities/estiloBoton'
import { cn } from '@/utilities/ui'
import { enlaceSeguro } from '@/utilities/enlaceSeguro'
import { INSTAGRAM_URL } from '@/utilities/instagram'
import { getMediaUrl } from '@/utilities/getMediaUrl'

import { HeroCarrusel, type SlideHero } from './HeroCarrusel'

const FOTO_POR_DEFECTO = '/brand/hero-2.jpg'

type Enlace = NonNullable<NonNullable<Page['hero']>['links']>[number]['link']

const hrefDe = (link: Enlace): string => {
  if (link.type === 'reference' && typeof link.reference?.value === 'object') {
    const { slug } = link.reference.value
    if (slug) return `${link.reference.relationTo !== 'pages' ? `/${link.reference.relationTo}` : ''}/${slug}`
  }
  return enlaceSeguro(link.url, '')
}

const posicionDe = (foto: Media | null) =>
  foto && typeof foto.focalX === 'number' && typeof foto.focalY === 'number'
    ? `${foto.focalX}% ${foto.focalY}%`
    : undefined

const HeroAncho: React.FC<{ hero: NonNullable<Page['hero']> }> = ({ hero }) => {
  const d = inicioDefaults.portada
  const foto = hero.media && typeof hero.media === 'object' ? hero.media : null
  const link = hero.links?.[0]?.link
  const href = link ? hrefDe(link) : ''

  const principal: SlideHero = {
    alt: foto?.alt || d.imagenAlt,
    boton: link?.label && href ? { href, newTab: !!link.newTab, texto: link.label } : null,
    etiqueta: typeof hero.etiqueta === 'string' ? hero.etiqueta : d.etiqueta,
    posicion: posicionDe(foto),
    src: foto?.url ? getMediaUrl(foto.url, foto.updatedAt) : FOTO_POR_DEFECTO,
    texto: typeof hero.texto === 'string' ? hero.texto : d.texto,
    titulo: typeof hero.titulo === 'string' ? hero.titulo : d.titulo,
    tituloCursiva: typeof hero.tituloCursiva === 'string' ? hero.tituloCursiva : d.tituloCursiva,
  }

  const extras: SlideHero[] = (hero.slides ?? [])
    .filter((s) => typeof s.imagen === 'object' && s.imagen?.url)
    .map((s) => {
      const imagen = s.imagen as Media
      const enlace = enlaceSeguro(s.botonEnlace, '')
      return {
        alt: imagen.alt || s.titulo,
        boton:
          s.botonTexto && enlace
            ? { href: enlace, newTab: /^https?:\/\//.test(enlace), texto: s.botonTexto }
            : null,
        etiqueta: s.etiqueta ?? '',
        posicion: posicionDe(imagen),
        src: getMediaUrl(imagen.url, imagen.updatedAt),
        texto: s.texto ?? '',
        titulo: s.titulo,
        tituloCursiva: s.tituloCursiva ?? '',
      }
    })

  return (
    <HeroCarrusel
      botonClase={estiloBoton(hero.colorBoton === 'verde' ? 'blanco' : hero.colorBoton, 'blanco')}
      slides={[principal, ...extras]}
    />
  )
}

export const HomeHero: React.FC<{ hero?: Page['hero'] | null }> = ({ hero }) => {
  if (hero?.estilo === 'ancho') return <HeroAncho hero={hero} />
  const d = inicioDefaults.portada
  const foto = hero?.media && typeof hero.media === 'object' ? hero.media : null
  const src = foto?.url ? getMediaUrl(foto.url, foto.updatedAt) : FOTO_POR_DEFECTO
  const posicion =
    foto && typeof foto.focalX === 'number' && typeof foto.focalY === 'number'
      ? `${foto.focalX}% ${foto.focalY}%`
      : undefined
  const etiqueta = typeof hero?.etiqueta === 'string' ? hero.etiqueta : d.etiqueta
  const titulo = typeof hero?.titulo === 'string' ? hero.titulo : d.titulo
  const tituloCursiva = typeof hero?.tituloCursiva === 'string' ? hero.tituloCursiva : d.tituloCursiva
  const texto = typeof hero?.texto === 'string' ? hero.texto : d.texto
  const boton = hero?.links?.[0]?.link

  // La foto se muestra entera: en escritorio la columna toma la proporción de la imagen
  const proporcion = foto?.width && foto?.height ? `${foto.width} / ${foto.height}` : '2 / 3'

  return (
    <section className="bg-rosa-suave">
      <div className="container flex flex-col-reverse gap-10 py-8 md:h-[calc(100svh-8.75rem)] md:min-h-[34rem] md:flex-row md:items-center md:justify-between md:gap-12 md:py-6">
        <div className="md:flex-1">
          {/* El bloque mide lo que mide el título, para que el texto y los botones queden alineados con él */}
          <div className="md:w-fit md:max-w-xl">
          {etiqueta && (
            <p className="entrada mb-5 text-[0.8125rem] font-medium uppercase tracking-[0.14em] text-verde">
              {etiqueta}
            </p>
          )}
          <h1
            className="entrada font-serif text-4xl leading-[1.1] text-verde md:text-5xl lg:text-6xl"
            style={{ '--retraso': '0.15s' } as React.CSSProperties}
          >
            {titulo} <em className="italic">{tituloCursiva}</em>
          </h1>
          {texto && (
            <p
              className="entrada mt-6 text-base leading-relaxed text-foreground md:text-justify md:hyphens-auto md:w-0 md:min-w-full md:text-lg"
              style={{ '--retraso': '0.25s' } as React.CSSProperties}
            >
              {texto}
            </p>
          )}
          <div
            className="entrada mt-9 flex flex-col items-center gap-4 md:flex-row md:flex-wrap md:gap-x-8"
            style={{ '--retraso': '0.4s' } as React.CSSProperties}
          >
            {boton && (
              <CMSLink
                {...boton}
                appearance="inline"
                className={cn(estiloBoton(hero?.colorBoton, 'verde'), 'w-full justify-center whitespace-nowrap text-center max-md:!px-3 max-md:!text-xs max-md:!tracking-[0.06em] md:w-auto')}
              />
            )}
            <a
              className="inline-flex items-center gap-2 border-b border-verde/40 pb-0.5 text-[0.9375rem] text-verde transition-colors hover:border-verde"
              href={INSTAGRAM_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Instagram aria-hidden="true" className="size-4" />
              Seguir en Instagram
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          </div>
          </div>
        </div>

        <div
          className="entrada relative mx-auto w-full max-w-md shrink-0 overflow-hidden rounded-xl bg-rosa md:mx-0 md:h-full md:w-auto md:max-w-[50%]"
          style={{ '--retraso': '0.1s', aspectRatio: proporcion } as React.CSSProperties}
        >
          <Image
            alt={foto?.alt || d.imagenAlt}
            className="object-cover"
            fill
            priority
            quality={IMAGE_QUALITY}
            sizes="(min-width: 768px) 40vw, 100vw"
            src={src}
            style={posicion ? { objectPosition: posicion } : undefined}
          />
        </div>
      </div>
    </section>
  )
}
