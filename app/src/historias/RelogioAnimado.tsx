import { useEffect, useRef, useState } from 'react'

// Animação da pílula de horas: os ponteiros andam e os minutos são contados de 5 em 5.
// Com "menos movimento" no aparelho, mostra direto o resultado com a contagem.

const TINTA = '#1B2340'
type Hora = { hora: number; minuto: number }

function ponta(ang: number, r: number) {
  const rad = ((ang - 90) * Math.PI) / 180
  return { x: 120 + r * Math.cos(rad), y: 120 + r * Math.sin(rad) }
}

export function RelogioAnimado({ de, ate, segundosPor5Min = 1.1 }: { de: Hora; ate: Hora; segundosPor5Min?: number }) {
  const inicio = de.hora * 60 + de.minuto
  const fim = ate.hora * 60 + ate.minuto
  const duracao = Math.max(1, ((fim - inicio) / 5) * segundosPor5Min * 1000)
  const calmo = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [t, setT] = useState(calmo ? 1 : 0)
  const [rodada, setRodada] = useState(0)
  const quadro = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (calmo) return
    const t0 = performance.now()
    const passo = (agora: number) => {
      const p = Math.min(1, (agora - t0) / duracao)
      setT(p)
      if (p < 1) quadro.current = requestAnimationFrame(passo)
    }
    quadro.current = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro.current!)
  }, [rodada, duracao, calmo])

  const total = inicio + (fim - inicio) * t
  const h = Math.floor(total / 60)
  const m = total % 60
  const angMin = (m / 60) * 360
  const angHora = ((h % 12) / 12) * 360 + (m / 60) * 30
  const pm = ponta(angMin, 78)
  const ph = ponta(angHora, 50)
  // minutos contados desde o 12, de 5 em 5, até onde o ponteiro grande já passou
  const contados = Math.floor(m / 5 + 1e-6)
  const pronto = t >= 1
  const minutoFinal = ate.minuto

  return (
    <div className="relogio-animado">
      <svg width="264" height="264" viewBox="-12 -12 264 264" role="img" aria-label={`Relógio. Os ponteiros andam até ${ate.hora} horas e ${ate.minuto} minutos, contando os minutos de 5 em 5.`}>
        {contados > 0 && (
          <path
            d={`M 120 14 A 106 106 0 ${angMin > 180 ? 1 : 0} 1 ${ponta(angMin, 106).x} ${ponta(angMin, 106).y}`}
            fill="none"
            stroke="#F28C28"
            strokeWidth="6"
            strokeLinecap="round"
          />
        )}
        <circle cx="120" cy="120" r="92" fill="#fff" stroke={TINTA} strokeWidth="6" />
        {Array.from({ length: 12 }, (_, i) => {
          const p = ponta(i * 30, 72)
          return (
            <text key={i} x={p.x} y={p.y + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill={TINTA} fontFamily="Nunito, sans-serif">
              {i === 0 ? 12 : i}
            </text>
          )
        })}
        {Array.from({ length: contados }, (_, i) => {
          const p = ponta((i + 1) * 30, 116)
          return (
            <text key={i} className="conta-5" x={p.x} y={p.y + 6} textAnchor="middle" fontSize="17" fontWeight="800" fill="#B45F06" fontFamily="Nunito, sans-serif">
              {(i + 1) * 5}
            </text>
          )
        })}
        <line x1="120" y1="120" x2={ph.x} y2={ph.y} stroke={TINTA} strokeWidth="10" strokeLinecap="round" />
        <line x1="120" y1="120" x2={pm.x} y2={pm.y} stroke="#2F6FED" strokeWidth="6" strokeLinecap="round" />
        <circle cx="120" cy="120" r="8" fill={TINTA} />
      </svg>
      <p className="relogio-legenda" aria-live="polite">
        {pronto ? (
          <>
            Ponteiro pequeno no {ate.hora}: <strong>{ate.hora} horas</strong>. Ponteiro grande andou {minutoFinal / 5} números: <strong>{minutoFinal} minutos</strong>.
          </>
        ) : (
          <>Contando: {contados * 5} minutos…</>
        )}
      </p>
      {!calmo && (
        <button type="button" className="botao-contorno pequeno" onClick={() => { setT(0); setRodada(rodada + 1) }} disabled={!pronto}>
          Ver de novo
        </button>
      )}
    </div>
  )
}
