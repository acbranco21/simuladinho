// Histórias em quadrinhos (protótipo da nova proposta: aprender com histórias).
// Cada quadro é descrito por dados e desenhado em código (historias/Quadrinho.tsx): nada de imagem pronta.
// Personagens fixos: Lia e Téo (colegas do 3º ano) e a coruja do Simuladinho.

export type Personagem = 'lia' | 'teo' | 'coruja'
export type Expressao = 'feliz' | 'pensando' | 'surpresa' | 'falando' | 'triste'
export type Fundo = 'cozinha' | 'rua' | 'museu' | 'escola' | 'onibus'

export interface Figurante {
  quem: Personagem
  /** posição horizontal do centro, de 0 (esquerda) a 320 (direita) */
  x: number
  expr?: Expressao
  /** braço levantado apontando (para o relógio, por exemplo) */
  aponta?: boolean
  /** olha para a esquerda */
  espelhado?: boolean
}

export interface Balao {
  quem: Personagem
  texto: string
  /** canto do quadro onde o balão fica */
  lado: 'esquerda' | 'direita' | 'centro'
  /** pensamento (nuvem) em vez de fala */
  pensa?: boolean
}

export interface Quadro {
  id: string
  fundo: Fundo
  personagens: Figurante[]
  relogio?: { hora: number; minuto: number; x: number; y: number; r: number; contagem?: boolean }
  baloes: Balao[]
  legenda?: string
}

export interface Historia {
  id: string
  titulo: string
  /** liga a história à habilidade das questões e da pílula */
  habilidade: string
  quadros: Quadro[]
}

const HORAS = 'Horas em relógio analógico e digital'

/** Abertura do tema: apresenta a situação antes da explicação. */
export const EXCURSAO: Historia = {
  id: 'excursao-museu',
  titulo: 'A excursão ao museu',
  habilidade: HORAS,
  quadros: [
    {
      id: 'exc-1',
      fundo: 'cozinha',
      personagens: [{ quem: 'lia', x: 92, expr: 'feliz', aponta: true }],
      relogio: { hora: 7, minuto: 0, x: 232, y: 72, r: 38 },
      baloes: [{ quem: 'lia', texto: 'Hoje tem excursão! O ônibus sai às 8 horas e 15 minutos.', lado: 'esquerda' }],
      legenda: 'Cedinho, na casa da Lia.',
    },
    {
      id: 'exc-2',
      fundo: 'rua',
      personagens: [
        { quem: 'teo', x: 70, expr: 'surpresa' },
        { quem: 'lia', x: 160, expr: 'pensando', espelhado: true },
      ],
      relogio: { hora: 7, minuto: 45, x: 262, y: 60, r: 34 },
      baloes: [
        { quem: 'teo', texto: 'Que horas são? Será que perdemos o ônibus?', lado: 'esquerda' },
        { quem: 'lia', texto: 'O ponteiro grande está no 9… são 9 horas?', lado: 'centro', pensa: true },
      ],
    },
    {
      id: 'exc-3',
      fundo: 'rua',
      personagens: [
        { quem: 'coruja', x: 68, expr: 'falando' },
        { quem: 'lia', x: 170, expr: 'surpresa', espelhado: true },
      ],
      relogio: { hora: 7, minuto: 45, x: 232, y: 92, r: 40, contagem: true },
      baloes: [{ quem: 'coruja', texto: 'O ponteiro pequeno mostra as horas. O grande mostra os minutos: conte de 5 em 5!', lado: 'esquerda' }],
    },
    {
      id: 'exc-4',
      fundo: 'onibus',
      personagens: [
        { quem: 'lia', x: 96, expr: 'feliz' },
        { quem: 'teo', x: 196, expr: 'feliz', espelhado: true },
      ],
      baloes: [
        { quem: 'lia', texto: '5, 10, 15… 45! São 7 horas e 45 minutos.', lado: 'esquerda' },
        { quem: 'teo', texto: 'Faltam 30 minutos. Dá tempo!', lado: 'direita' },
      ],
    },
  ],
}

/** Depois de um erro: um personagem erra do mesmo jeito e descobre o porquê, sem culpa. */
export const CORRECAO_HORAS: Historia = {
  id: 'correcao-horas',
  titulo: 'O Téo também confundiu',
  habilidade: HORAS,
  quadros: [
    {
      id: 'cor-1',
      fundo: 'museu',
      personagens: [{ quem: 'teo', x: 96, expr: 'falando', aponta: true }],
      relogio: { hora: 8, minuto: 45, x: 236, y: 112, r: 40 },
      baloes: [{ quem: 'teo', texto: 'O grande está no 9: são 9 horas!', lado: 'esquerda' }],
    },
    {
      id: 'cor-2',
      fundo: 'museu',
      personagens: [
        { quem: 'coruja', x: 70, expr: 'falando' },
        { quem: 'teo', x: 168, expr: 'pensando', espelhado: true },
      ],
      relogio: { hora: 8, minuto: 45, x: 240, y: 118, r: 38, contagem: true },
      baloes: [{ quem: 'coruja', texto: 'As horas são do pequeno: 8. O grande no 9 vale 45 minutos.', lado: 'esquerda' }],
    },
  ],
}

/** Quadros usados como abertura de questões-história (campo `cena` da questão). */
export const CENAS: Record<string, Quadro> = {
  'museu-chegada': {
    id: 'museu-chegada',
    fundo: 'museu',
    personagens: [
      { quem: 'lia', x: 70, expr: 'feliz' },
      { quem: 'teo', x: 150, expr: 'surpresa', espelhado: true },
    ],
    baloes: [{ quem: 'teo', texto: 'Chegamos! Olha o relógio da entrada.', lado: 'esquerda' }],
    legenda: 'A turma chega ao museu.',
  },
  'museu-lanche': {
    id: 'museu-lanche',
    fundo: 'museu',
    personagens: [
      { quem: 'coruja', x: 64, expr: 'falando' },
      { quem: 'lia', x: 150, expr: 'pensando', espelhado: true },
    ],
    baloes: [{ quem: 'coruja', texto: 'O lanche é às 10 horas e 30 minutos. Não se atrasem!', lado: 'esquerda' }],
  },
  'museu-volta': {
    id: 'museu-volta',
    fundo: 'onibus',
    personagens: [
      { quem: 'teo', x: 90, expr: 'falando' },
      { quem: 'lia', x: 190, expr: 'pensando', espelhado: true },
    ],
    baloes: [{ quem: 'teo', texto: 'O ônibus sai às 11 horas. A viagem dura 30 minutos.', lado: 'esquerda' }],
    legenda: 'Hora de voltar para a escola.',
  },
}

export const HISTORIAS: Historia[] = [EXCURSAO]
export const ABERTURA_POR_HABILIDADE = new Map(HISTORIAS.map((h) => [h.habilidade, h]))
export const CORRECAO_POR_HABILIDADE = new Map([CORRECAO_HORAS].map((h) => [h.habilidade, h]))

/** Texto corrido da história, para ouvir em voz alta. */
export function textoParaOuvir(quadros: Quadro[]): string {
  const nome: Record<Personagem, string> = { lia: 'Lia', teo: 'Téo', coruja: 'Coruja' }
  return quadros.map((q) => [q.legenda, ...q.baloes.map((b) => `${nome[b.quem]}: ${b.texto}`)].filter(Boolean).join(' ')).join(' ')
}
