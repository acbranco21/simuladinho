# Simuladinho

Aplicativo que ajuda a criança a fixar o que está aprendendo na escola, com histórias em quadrinhos, animações e simulados das provas da própria escola. Feito para uma aluna do 3º ano do Ensino Fundamental, usado em tablet Android, com painel de administrador para o pai.

A proposta mudou em 02/12/2026: deixou de ser preparação para provas de bolsa. Ver `docs/proposta.md`.

## Status

| Etapa | Situação |
| --- | --- |
| 1. Avaliação pedagógica | Concluída (ver `docs/`) |
| 2. Escopo do MVP e telas | Telas desenhadas (ver `design/`) |
| 3. Banco inicial de questões gerado por IA | Lote 1 pronto: 151 questões revisadas às cegas (ver `ia/LOTES.md`) |
| 4. Desenvolvimento do app (aluna + administrador) | v0.6: treino, simulado oficial da série seguinte, treino livre do 3º ao 9º ano, três coleções próprias, estudar, evolução, Projeto de Vida, painel e dois visuais (ver `app/README.md`) |
| 5. Teste com ela por 2–3 semanas | Em andamento (instalado no tablet em 10/11/2026) |
| 6. Nova proposta: aprender com histórias | Protótipo v0.7 numa habilidade (ler as horas): quadrinhos, animação e questões-história (ver `docs/proposta.md`) |

## Estrutura de pastas

```
simuladinho/
├── README.md                  ← este arquivo
├── docs/                      ← proposta, avaliação pedagógica, requisitos do MVP, decisões técnicas
├── design/
│   └── telas/                 ← fontes das 6 telas (.dc.html) + layout do canvas
├── conteudo/
│   ├── matriz-curricular.json ← matérias × séries × habilidades (base para gerar questões)
│   ├── questoes/              ← formato (schema) das questões + exemplos
│   └── pilulas/               ← conteúdo didático curto por tópico
├── arte/                      ← desenhos a lápis de cor feitos em código (anidoodle)
├── ia/
│   ├── README.md              ← pipeline de geração/revisão e regra de tamanho de sessão
│   └── prompts/               ← prompts de geração e de revisão independente
└── app/                       ← código do aplicativo (a iniciar)
```

## App publicado

**https://acbranco21.github.io/simuladinho/** — publicado automaticamente pelo GitHub Actions (`.github/workflows/deploy.yml`) a cada envio para a branch `main`. Os testes rodam antes; se falharem, nada é publicado.

## Links de trabalho

- Avaliação pedagógica (documento vivo): https://claude.ai/artifact/4nsiZiT4NvzAcmkviYQyV9
- Telas do MVP (canvas de design): https://claude.ai/artifact/WdnV9qLXSVL4H3TnS8Xm3y

## Próximo passo

Testar o protótipo das histórias com a aluna por 1–2 semanas (roteiro em `docs/proposta.md`). Se der certo: uma história por habilidade do 3º ano e a escolha "o que a turma está estudando" no painel. Antes de publicar ou vender: checar LGPD e ECA Digital.
