import { describe, expect, it } from 'vitest'
import { ABERTURA_POR_HABILIDADE, CENAS, CORRECAO_POR_HABILIDADE, EXCURSAO, CORRECAO_HORAS } from '../conteudo/historias'
import { PILULAS } from '../conteudo/pilulas'
import historias from '../dados/questoes-historias.json'
import { BANCO } from '../dados/banco'
import type { Questao } from '../tipos'

const QS = historias as Questao[]

/** "8 horas e 45 minutos", "10 horas em ponto" → minutos do dia */
function lerTexto(t: string): number {
  const m = /^(\d+) horas? (?:e (\d+) minutos|em ponto)$/.exec(t)
  if (!m) throw new Error(`formato inesperado: ${t}`)
  return Number(m[1]) * 60 + Number(m[2] ?? 0)
}
const doRelogio = (f: { parametros: Record<string, unknown> }) => Number(f.parametros.hora) * 60 + Number(f.parametros.minuto)

describe('questões-história de horas', () => {
  it('entram no banco, no 3º ano e na habilidade da pílula', () => {
    const pilula = PILULAS.find((p) => p.id === 'pilula-horas')!
    for (const q of QS) {
      const noBanco = BANCO.find((b) => b.id === q.id)!
      expect(noBanco.serie).toBe(3)
      expect(noBanco.habilidade).toBe(pilula.habilidade)
      expect(CENAS[q.cena!]).toBeDefined()
    }
  })

  it('têm 5 alternativas distintas e só uma igual à resposta calculada', () => {
    for (const q of QS) {
      expect(new Set(q.alternativas.map((a) => a.texto)).size).toBe(5)
      const certo =
        q.id === 'hist-hora-0003'
          ? doRelogio(q.figura!) + 30 // sai às 11h, viagem de 30 min
          : q.figura
            ? doRelogio(q.figura)
            : 10 * 60 + 30 // lanche às 10h30
      const iguais = q.alternativas.filter((a) => lerTexto(a.texto) === certo)
      expect(iguais.map((a) => a.letra)).toEqual([q.gabarito])
    }
  })

  it('o desenho de cada relógio-alternativa bate com o texto dela', () => {
    for (const q of QS) for (const a of q.alternativas) if (a.figura) expect(doRelogio(a.figura)).toBe(lerTexto(a.texto))
  })

  it('só a alternativa certa fica sem "erro típico"', () => {
    for (const q of QS) expect(q.alternativas.filter((a) => !a.erro_tipico).map((a) => a.letra)).toEqual([q.gabarito])
  })
})

describe('histórias', () => {
  it('abertura e correção estão ligadas à habilidade das horas', () => {
    expect(ABERTURA_POR_HABILIDADE.get(EXCURSAO.habilidade)).toBe(EXCURSAO)
    expect(CORRECAO_POR_HABILIDADE.get(CORRECAO_HORAS.habilidade)).toBe(CORRECAO_HORAS)
  })

  it('a conta da coruja confere com o relógio do quadro', () => {
    // quadro 3: 7h45 → "5, 10, 15… 45"; quadro 4: faltam 30 min para as 8h15
    const q3 = EXCURSAO.quadros[2].relogio!
    expect(q3.hora * 60 + q3.minuto).toBe(7 * 60 + 45)
    expect(8 * 60 + 15 - (q3.hora * 60 + q3.minuto)).toBe(30)
  })

  it('balões curtos, que cabem no quadro', () => {
    const todos = [...EXCURSAO.quadros, ...CORRECAO_HORAS.quadros, ...Object.values(CENAS)].flatMap((q) => q.baloes)
    for (const b of todos) expect(b.texto.length).toBeLessThanOrEqual(85)
  })
})
