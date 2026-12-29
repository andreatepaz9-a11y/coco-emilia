import { sameColor } from './colorSwatches'

type Stock = { badge?: string | null; colors?: string[] | null; soldOutColors?: string[] | null }

/** Agotado entero: marcado con la etiqueta, o sin ningún color disponible */
export const isSoldOut = ({ badge, colors, soldOutColors }: Stock) =>
  badge === 'Agotado' ||
  Boolean(colors?.length && colors.every((color) => soldOutColors?.some((c) => sameColor(c, color))))
