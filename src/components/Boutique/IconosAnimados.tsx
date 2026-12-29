import React from 'react'

// Iconos de línea dibujados a mano. Cada parte lleva una clase ic-* que se anima en globals.css.
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  strokeWidth: 1.6,
}

type Props = { className?: string }

export const IconoCamion: React.FC<Props> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 48 44" {...base}>
    <g className="ic-camion">
      <rect height="19" rx="2" width="20" x="11" y="12" />
      <path d="M31 18h7l6 7v6H31z" />
      <path d="M35 18v6h7" />
      <g transform="translate(19 34)">
        <g className="ic-rueda">
          <circle r="4.2" />
          <path d="M0-2.6v5.2M-2.6 0h5.2" />
        </g>
      </g>
      <g transform="translate(38 34)">
        <g className="ic-rueda">
          <circle r="4.2" />
          <path d="M0-2.6v5.2M-2.6 0h5.2" />
        </g>
      </g>
    </g>
    <path className="ic-lineas" d="M2 17h5M0 23h7M3 29h4" />
  </svg>
)

export const IconoRegalo: React.FC<Props> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 48 48" {...base}>
    <rect height="18" rx="1.5" width="30" x="9" y="22" />
    <path d="M24 22v18" />
    <g className="ic-tapa">
      <rect height="6" rx="1.5" width="34" x="7" y="16" />
      <path d="M24 16v6" />
      <path className="ic-lazo" d="M24 16c-3-6-10-6-9-2.5s7 3 9 2.5c2 .5 8 1 9-2.5s-6-3.5-9 2.5z" />
    </g>
    <circle className="ic-confeti c1" cx="12" cy="9" fill="currentColor" r="1.1" stroke="none" />
    <circle className="ic-confeti c2" cx="24" cy="5" fill="currentColor" r="1.1" stroke="none" />
    <circle className="ic-confeti c3" cx="37" cy="9" fill="currentColor" r="1.1" stroke="none" />
  </svg>
)

const estrella = 'M0-9C1-3 3-1 9 0C3 1 1 3 0 9C-1 3-3 1-9 0C-3-1-1-3 0-9Z'

export const IconoChispas: React.FC<Props> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 48 48" {...base}>
    <g transform="translate(22 27) scale(1.35)">
      <path className="ic-estrella e1" d={estrella} />
    </g>
    <g transform="translate(37 12) scale(0.62)">
      <path className="ic-estrella e2" d={estrella} />
    </g>
    <g transform="translate(10 12) scale(0.5)">
      <path className="ic-estrella e3" d={estrella} />
    </g>
    <g transform="translate(38 37) scale(0.45)">
      <path className="ic-estrella e4" d={estrella} />
    </g>
  </svg>
)

export const IconoTransferencia: React.FC<Props> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 48 48" {...base}>
    <circle className="ic-moneda" cx="24" cy="24" r="7.5" />
    <text
      fill="currentColor"
      fontFamily="serif"
      fontSize="10"
      stroke="none"
      textAnchor="middle"
      x="24"
      y="27.5"
    >
      Q
    </text>
    <g className="ic-flecha-a">
      <path d="M8 12h24M27 8l5 4-5 4" />
    </g>
    <g className="ic-flecha-b">
      <path d="M40 36H16M21 32l-5 4 5 4" />
    </g>
  </svg>
)
