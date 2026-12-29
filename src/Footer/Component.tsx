import { Instagram } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/utilities/instagram'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getPaginasMenu } from '@/utilities/getPaginasMenu'
import { Logo } from '@/components/Logo/Logo'
import { whatsappUrl } from '@/utilities/whatsapp'

const linkClass = 'inline-flex min-h-8 items-center text-sm underline-offset-4 hover:underline'

export async function Footer() {
  const [paginas, ajustes] = await Promise.all([getPaginasMenu(), getCachedGlobal('footer')()])

  // Pie pequeño y centrado: las colecciones y el buscador ya están en el menú de arriba
  return (
    <footer className="mt-auto bg-rosa text-verde">
      <div className="container flex flex-col items-center py-10 text-center">
        <Link aria-label="Coco Emilia, ir al inicio" className="inline-block" href="/">
          <Logo className="h-16" />
        </Link>
        <p className="mt-3 font-serif text-lg italic leading-snug">
          {ajustes.frase || 'Tu estilo, con mucho cariño'}
        </p>

        <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          {ajustes.mostrarInstagram !== false && (
            <li>
              <a className={`${linkClass} gap-2`} href={INSTAGRAM_URL} rel="noopener noreferrer" target="_blank">
                <Instagram aria-hidden="true" className="size-4" />@{INSTAGRAM_HANDLE}
                <span className="sr-only">(se abre en una pestaña nueva)</span>
              </a>
            </li>
          )}
          <li>
            <a className={linkClass} href={whatsappUrl()} rel="noopener noreferrer" target="_blank">
              {ajustes.textoContacto || 'Contacto'}
              <span className="sr-only"> por WhatsApp (se abre en una pestaña nueva)</span>
            </a>
          </li>
          {paginas.map((pagina) => (
            <li key={pagina.id}>
              <Link className={linkClass} href={pagina.href}>
                {pagina.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-verde/20">
        <p className="container py-4 text-center text-xs tracking-wide">
          © {new Date().getFullYear()}{' '}
          {ajustes.textoFinal || 'Coco Emilia. Todos los derechos reservados.'}
        </p>
      </div>
    </footer>
  )
}
