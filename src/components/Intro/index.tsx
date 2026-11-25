import React from 'react'

// Se recuerda por sesión: solo se ve en la primera entrada, no en cada página
const guardarVisita =
  "try{var s=sessionStorage;if(s.getItem('intro')){document.documentElement.dataset.intro='visto'}else{s.setItem('intro','1')}}catch(e){}"

// En desarrollo (tu local) se ve en cada carga para poder revisarla
export const IntroScript: React.FC = () =>
  process.env.NODE_ENV === 'production' ? (
    <script dangerouslySetInnerHTML={{ __html: guardarVisita }} />
  ) : null

// Florecitas como la de tu logo: pétalos blancos y centro rosa. Los valores son fijos para que el servidor y el navegador coincidan.
const FLORES = Array.from({ length: 18 }, (_, i) => ({
  delay: ((i * 37) % 17) / 10,
  dur: 3 + ((i * 13) % 9) / 6,
  giro: (i % 2 ? 1 : -1) * (160 + ((i * 29) % 200)),
  size: 1.1 + ((i * 7) % 5) * 0.35,
  sway: (((i * 53) % 21) - 10) * 4,
  x: 3 + ((i * 97) % 94),
}))

const Flor: React.FC = () => (
  <svg aria-hidden="true" height="100%" viewBox="-20 -20 40 40" width="100%">
    {[0, 72, 144, 216, 288].map((giro) => (
      <ellipse
        cx="0"
        cy="-9"
        fill="#fff"
        key={giro}
        rx="6.2"
        ry="9"
        stroke="#f3c6d3"
        strokeWidth="0.8"
        transform={`rotate(${giro})`}
      />
    ))}
    <circle cx="0" cy="0" fill="#f2a6bf" r="4" />
  </svg>
)

export const Intro: React.FC = () => (
  <div aria-hidden="true" className="intro">
    {FLORES.map((f, i) => (
      <span
        className="intro-flor"
        key={i}
        style={
          {
            '--delay': `${f.delay}s`,
            '--dur': `${f.dur}s`,
            '--giro': `${f.giro}deg`,
            '--size': `${f.size}rem`,
            '--sway': `${f.sway}px`,
            '--x': `${f.x}%`,
          } as React.CSSProperties
        }
      >
        <Flor />
      </span>
    ))}
    <div className="intro-contenido">
      <div className="intro-camina">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="intro-muneca" height={760} src="/brand/muneca.png" width={339} />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="intro-logo" height={150} src="/brand/logo.png" width={143} />
    </div>
  </div>
)
