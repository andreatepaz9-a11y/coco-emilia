'use client'
import { type RowLabelProps, useRowLabel } from '@payloadcms/ui'

export const TarjetaRowLabel: React.FC<RowLabelProps> = () => {
  const { data, rowNumber } = useRowLabel<{ titulo?: string }>()
  return <div>{`${(rowNumber ?? 0) + 1}. ${data?.titulo || 'Tarjeta'}`}</div>
}
