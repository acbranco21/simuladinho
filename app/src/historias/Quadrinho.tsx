import { useId } from 'react'
import { ARTE } from '../arte'
import type { Balao, Expressao, Figurante, Fundo, Historia, Quadro } from '../conteudo/historias'
import { textoParaOuvir } from '../conteudo/historias'
import { useTema } from '../tema'

// Quadrinhos desenhados em código. Tudo é SVG simples com um filtro de "traço à mão";
// os balões são HTML (texto nítido, lido pelo leitor de tela e pela voz do aparelho).

const L = 320
const A = 240
const CHAO = 226

const TINTA = '#1B2340'

function ponta(cx: number, cy: number, ang: number, r: number) {
  const rad = ((ang - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

/** Relógio de parede. `contagem` escreve 5, 10, 15… por fora até o ponteiro grande. */
export function RelogioCena({ hora, minuto, x, y, r, contagem }: { hora: number; minuto: number; x: number; y: number; r: number; contagem?: boolean }) {
  const angMin = (minuto / 60) * 360
  const angHora = ((hora % 12) / 12) * 360 + (minuto / 60) * 30
  const m = ponta(x, y, angMin, r * 0.78)
  const h = ponta(x, y, angHora, r * 0.5)
  const marcas = contagem ? Math.round(minuto / 5) : 0
  return (
    <g>
      {contagem && marcas > 0 && (
        <path
          d={`M ${x} ${y - r - 6} A ${r + 6} ${r + 6} 0 ${angMin > 180 ? 1 : 0} 1 ${ponta(x, y, angMin, r + 6).x} ${ponta(x, y, angMin, r + 6).y}`}
          fill="none"
          stroke="#F28C28"
          strokeWidth="4"
          strokeLinecap="round"
        />
      )}
      <circle cx={x} cy={y} r={r} fill="#fff" stroke={TINTA} strokeWidth={Math.max(2.5, r / 12)} />
      {Array.from({ length: 12 }, (_, i) => {
        const p = ponta(x, y, i * 30, r * 0.76)
        return (
          <text key={i} x={p.x} y={p.y + r * 0.09} textAnchor="middle" fontSize={r * 0.26} fontWeight="800" fill={TINTA} fontFamily="Nunito, sans-serif">
            {i === 0 ? 12 : i}
          </text>
        )
      })}
      {contagem &&
        Array.from({ length: marcas }, (_, i) => {
          const p = ponta(x, y, (i + 1) * 30, r + 17)
          return (
            <text key={i} x={p.x} y={p.y + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill="#B45F06" fontFamily="Nunito, sans-serif">
              {(i + 1) * 5}
            </text>
          )
        })}
      <line x1={x} y1={y} x2={h.x} y2={h.y} stroke={TINTA} strokeWidth={Math.max(4, r / 7)} strokeLinecap="round" />
      <line x1={x} y1={y} x2={m.x} y2={m.y} stroke="#2F6FED" strokeWidth={Math.max(2.5, r / 12)} strokeLinecap="round" />
      <circle cx={x} cy={y} r={Math.max(3, r / 12)} fill={TINTA} />
    </g>
  )
}

function Cenario({ fundo }: { fundo: Fundo }) {
  switch (fundo) {
    case 'cozinha':
      return (
        <g>
          <rect width={L} height={A} fill="#FDF1DC" />
          <rect y={CHAO - 6} width={L} height={A} fill="#E8C9A0" />
          <rect x="22" y="26" width="80" height="62" rx="4" fill="#DCEEFF" stroke={TINTA} strokeWidth="2.5" />
          <line x1="62" y1="26" x2="62" y2="88" stroke={TINTA} strokeWidth="2" />
          <rect x="170" y="150" width="130" height="12" rx="3" fill="#C7894B" stroke={TINTA} strokeWidth="2.5" />
          <line x1="182" y1="162" x2="182" y2={CHAO - 6} stroke={TINTA} strokeWidth="3" />
          <line x1="288" y1="162" x2="288" y2={CHAO - 6} stroke={TINTA} strokeWidth="3" />
          <rect x="196" y="134" width="22" height="16" rx="3" fill="#F28C28" stroke={TINTA} strokeWidth="2" />
        </g>
      )
    case 'rua':
      return (
        <g>
          <rect width={L} height={A} fill="#DCEBFF" />
          <circle cx="44" cy="40" r="16" fill="#FFD66B" />
          <rect y={CHAO - 10} width={L} height={A} fill="#BFD9A8" />
          <rect y={CHAO - 2} width={L} height={A} fill="#C9CCD6" />
          <line x1="302" y1="164" x2="302" y2={CHAO - 2} stroke={TINTA} strokeWidth="4" />
          <rect x="284" y="160" width="34" height="20" rx="4" fill="#2F6FED" stroke={TINTA} strokeWidth="2" />
          <text x="301" y="175" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff" fontFamily="Nunito, sans-serif">
            BUS
          </text>
        </g>
      )
    case 'museu':
      return (
        <g>
          <rect width={L} height={A} fill="#E4F0FF" />
          <rect y={CHAO - 4} width={L} height={A} fill="#D9D3C7" />
          <path d="M150 34 L318 34 L318 52 L150 52 Z" fill="#EFE7D6" stroke={TINTA} strokeWidth="2.5" />
          <path d="M146 34 L234 8 L322 34 Z" fill="#EFE7D6" stroke={TINTA} strokeWidth="2.5" />
          {[170, 206, 262, 298].map((cx) => (
            <rect key={cx} x={cx - 7} y="52" width="14" height={CHAO - 66} fill="#F7F1E4" stroke={TINTA} strokeWidth="2" />
          ))}
          <rect x="150" y={CHAO - 14} width="170" height="10" fill="#EFE7D6" stroke={TINTA} strokeWidth="2" />
          <text x="234" y="47" textAnchor="middle" fontSize="11" fontWeight="800" fill={TINTA} fontFamily="Nunito, sans-serif" letterSpacing="2">
            MUSEU
          </text>
        </g>
      )
    case 'onibus':
      return (
        <g>
          <rect width={L} height={A} fill="#FFE9A8" />
          <rect x="10" y="20" width="300" height="80" rx="10" fill="#DCEBFF" stroke={TINTA} strokeWidth="2.5" />
          {[85, 160, 235].map((x) => (
            <line key={x} x1={x} y1="20" x2={x} y2="100" stroke={TINTA} strokeWidth="2.5" />
          ))}
          <path d="M20 90 Q60 70 100 92 Q150 66 200 90 Q250 72 300 92" fill="none" stroke="#8CC17A" strokeWidth="5" />
          <rect y={CHAO - 30} width={L} height={A} fill="#F2C14E" />
          <rect x="0" y={CHAO - 34} width={L} height="6" fill="#D99A1C" />
        </g>
      )
    case 'escola':
      return (
        <g>
          <rect width={L} height={A} fill="#E6F4EA" />
          <rect y={CHAO - 6} width={L} height={A} fill="#BFD9A8" />
          <rect x="150" y="40" width="160" height={CHAO - 46} fill="#F7D9C4" stroke={TINTA} strokeWidth="2.5" />
        </g>
      )
  }
}

const BOCA: Record<Expressao, string> = {
  feliz: 'M-8 6 Q0 14 8 6',
  falando: 'M-6 6 Q0 13 6 6 Z',
  pensando: 'M-5 8 L5 7',
  surpresa: '',
  triste: 'M-7 11 Q0 5 7 11',
}

function Crianca({ p, menina }: { p: Figurante; menina: boolean }) {
  const expr = p.expr ?? 'feliz'
  const pele = menina ? '#F1C9A5' : '#C98F62'
  const camisa = menina ? '#F28C28' : '#2F6FED'
  const cabelo = menina ? '#5B3A1E' : '#1F1A17'
  const yCab = CHAO - 118
  return (
    <g transform={`translate(${p.x} 0) scale(${p.espelhado ? -1 : 1} 1)`}>
      {/* pernas */}
      <line x1="-9" y1={CHAO - 36} x2="-11" y2={CHAO} stroke={TINTA} strokeWidth="7" strokeLinecap="round" />
      <line x1="9" y1={CHAO - 36} x2="11" y2={CHAO} stroke={TINTA} strokeWidth="7" strokeLinecap="round" />
      {/* corpo */}
      {menina ? (
        <path d={`M-20 ${CHAO - 30} L-14 ${CHAO - 82} Q0 ${CHAO - 90} 14 ${CHAO - 82} L20 ${CHAO - 30} Z`} fill={camisa} stroke={TINTA} strokeWidth="2.5" strokeLinejoin="round" />
      ) : (
        <rect x="-17" y={CHAO - 84} width="34" height="52" rx="10" fill={camisa} stroke={TINTA} strokeWidth="2.5" />
      )}
      {/* braços */}
      <path d={`M-15 ${CHAO - 76} Q-26 ${CHAO - 58} -22 ${CHAO - 44}`} fill="none" stroke={pele} strokeWidth="7" strokeLinecap="round" />
      {p.aponta ? (
        <path d={`M15 ${CHAO - 76} Q32 ${CHAO - 94} 40 ${CHAO - 118}`} fill="none" stroke={pele} strokeWidth="7" strokeLinecap="round" />
      ) : expr === 'pensando' ? (
        <path d={`M15 ${CHAO - 76} Q24 ${CHAO - 70} 8 ${CHAO - 98}`} fill="none" stroke={pele} strokeWidth="7" strokeLinecap="round" />
      ) : (
        <path d={`M15 ${CHAO - 76} Q26 ${CHAO - 58} 22 ${CHAO - 44}`} fill="none" stroke={pele} strokeWidth="7" strokeLinecap="round" />
      )}
      {/* cabeça */}
      {menina && (
        <>
          <circle cx="-27" cy={yCab + 10} r="9" fill={cabelo} />
          <circle cx="27" cy={yCab + 10} r="9" fill={cabelo} />
        </>
      )}
      <circle cx="0" cy={yCab + 14} r="25" fill={pele} stroke={TINTA} strokeWidth="2.5" />
      {menina ? (
        <path d={`M-25 ${yCab + 10} Q-22 ${yCab - 14} 0 ${yCab - 12} Q22 ${yCab - 14} 25 ${yCab + 10} Q10 ${yCab - 2} -25 ${yCab + 10} Z`} fill={cabelo} />
      ) : (
        <g fill={cabelo}>
          {[-18, -9, 0, 9, 18].map((cx) => (
            <circle key={cx} cx={cx} cy={yCab - 6 + Math.abs(cx) / 3} r="9" />
          ))}
        </g>
      )}
      {/* rosto */}
      <circle cx="-8" cy={yCab + 13} r="3" fill={TINTA} />
      <circle cx="8" cy={yCab + 13} r="3" fill={TINTA} />
      {expr === 'surpresa' ? (
        <ellipse cx="0" cy={yCab + 27} rx="4" ry="5" fill={TINTA} />
      ) : (
        <path d={BOCA[expr]} transform={`translate(0 ${yCab + 19})`} fill={expr === 'falando' ? '#B33' : 'none'} stroke={TINTA} strokeWidth="2.5" strokeLinecap="round" />
      )}
      {expr === 'pensando' && <path d={`M-12 ${yCab + 4} L-4 ${yCab + 6}`} stroke={TINTA} strokeWidth="2" strokeLinecap="round" />}
    </g>
  )
}

function Coruja({ p }: { p: Figurante }) {
  const tema = useTema()
  const altura = 96
  if (tema === 'caderno')
    return <image href={p.expr === 'feliz' ? ARTE.corujaFeliz : ARTE.coruja} x={p.x - 48} y={CHAO - altura - 30} height={altura + 10} width={96} preserveAspectRatio="xMidYMax meet" />
  // visual clássico: a coruja vetorial do app
  return (
    <g transform={`translate(${p.x - 40} ${CHAO - 92}) scale(1.25)`}>
      <circle cx="32" cy="34" r="26" fill="#2F6FED" />
      <circle cx="23" cy="30" r="9" fill="#fff" />
      <circle cx="41" cy="30" r="9" fill="#fff" />
      <circle cx="24" cy="31" r="4" fill={TINTA} />
      <circle cx="40" cy="31" r="4" fill={TINTA} />
      <path d="M28 40 L32 45 L36 40 Z" fill="#F28C28" />
      <path d="M12 14 L20 22 M52 14 L44 22" stroke="#2F6FED" strokeWidth="5" strokeLinecap="round" />
    </g>
  )
}

function Personagens({ lista }: { lista: Figurante[] }) {
  return (
    <>
      {lista.map((p, i) => (p.quem === 'coruja' ? <Coruja key={i} p={p} /> : <Crianca key={i} p={p} menina={p.quem === 'lia'} />))}
    </>
  )
}

/** Balão na faixa acima da cena; o rabinho aponta para quem fala (posição x do personagem). */
function BalaoHtml({ b, x }: { b: Balao; x: number }) {
  const cauda = Math.min(90, Math.max(10, (x / L) * 100))
  return (
    <p className={`balao${b.pensa ? ' pensa' : ''} quem-${b.quem}`} style={{ ['--cauda' as string]: `${cauda}%` }}>
      {b.texto}
    </p>
  )
}

/** Um quadro: cenário + personagens + relógio (SVG) e balões (HTML). */
export function QuadroDesenho({ quadro, numero }: { quadro: Quadro; numero?: number }) {
  const id = useId().replace(/:/g, '')
  const r = quadro.relogio
  const descricao = [quadro.legenda, ...quadro.baloes.map((b) => b.texto)].filter(Boolean).join(' ')
  return (
    <figure className="quadro" aria-label={numero ? `Quadro ${numero}` : undefined}>
      {quadro.legenda && <figcaption className="legenda-quadro">{quadro.legenda}</figcaption>}
      <div className="quadro-caixa">
        {quadro.baloes.length > 0 && (
          <div className="baloes">
            {quadro.baloes.map((b, i) => (
              <BalaoHtml key={i} b={b} x={quadro.personagens.find((pp) => pp.quem === b.quem)?.x ?? L / 2} />
            ))}
          </div>
        )}
        <div className="quadro-palco">
        <svg viewBox={`0 0 ${L} ${A}`} role="img" aria-label={descricao} preserveAspectRatio="xMidYMax slice">
          <defs>
            <filter id={`lapis-${id}`}>
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
              <feDisplacementMap in="SourceGraphic" scale="2.2" />
            </filter>
          </defs>
          <g filter={`url(#lapis-${id})`}>
            <Cenario fundo={quadro.fundo} />
            {r && <RelogioCena {...r} />}
            <Personagens lista={quadro.personagens} />
          </g>
        </svg>
        </div>
      </div>
    </figure>
  )
}

function ouvirTexto(texto: string) {
  if (!('speechSynthesis' in window)) return
  const fala = new SpeechSynthesisUtterance(texto)
  fala.lang = 'pt-BR'
  fala.rate = 0.9
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(fala)
}

/** Uma tira de quadrinhos com título e "ouvir a história". */
export function Quadrinho({ historia, compacta = false }: { historia: Historia; compacta?: boolean }) {
  return (
    <section className={`cartao quadrinho${compacta ? ' compacta' : ''}`} aria-label={`História: ${historia.titulo}`}>
      <header className="quadrinho-topo">
        <h2>{historia.titulo}</h2>
        <button type="button" className="botao-contorno pequeno" onClick={() => ouvirTexto(textoParaOuvir(historia.quadros))}>
          Ouvir a história
        </button>
      </header>
      <div className="tira" style={{ gridTemplateColumns: `repeat(${historia.quadros.length}, minmax(0, 1fr))` }}>
        {historia.quadros.map((q, i) => (
          <QuadroDesenho key={q.id} quadro={q} numero={i + 1} />
        ))}
      </div>
    </section>
  )
}
