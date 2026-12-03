# Proposta do Simuladinho

> Decidida em 02/12/2026. Substitui o foco anterior ("preparação para provas de bolsa").

## Em uma frase

O Simuladinho ajuda a criança a fixar o que está aprendendo na escola agora, com histórias em quadrinhos e animações que mostram cada conteúdo numa situação real, e simulados que preparam para as provas da própria escola.

## O que mudou e por quê

| Antes | Agora | Por quê |
| --- | --- | --- |
| Preparação para prova de bolsa de outro colégio | Apoio ao que a escola está ensinando | A escola vira aliada (antes o uso era "sair dela"); a necessidade dura o ano todo, não só na temporada de bolsões |
| Simulado da série seguinte, alta dificuldade | Simulado da prova do bimestre, com o conteúdo estudado | Mostra o que revisar antes da prova de verdade |
| Motivação por XP, medalhas e sequência | Motivação por histórias com personagens fixos, além de XP e medalhas | A criança volta para saber o que acontece, não só para ganhar pontos |
| Explicação em texto e figura parada | Quadrinho de abertura, animação na explicação e quadrinho de correção | Mostra o conteúdo acontecendo e explica o erro sem culpa |

## Os três diferenciais

1. **Acompanha a semana da escola.** O responsável indica o que a turma está estudando (habilidades da BNCC). O treino, as histórias e o simulado seguem isso. O campo atual "Material Positivo · até onde a turma chegou" vira essa escolha, sem marca de sistema de ensino.
2. **Histórias com personagens fixos.** Lia e Téo (colegas do 3º ano) e a coruja do Simuladinho vivem situações em que o conteúdo aparece: a excursão que depende de ler as horas, a pizza da festa (frações), o convite da festa (gênero textual).
3. **Simulado da prova da escola.** A "provinha do bimestre", no formato das provas escolares, com correção comentada e a lista do que revisar.

## Onde entram quadrinhos e animações

| Formato | Onde entra | Para quê |
| --- | --- | --- |
| Quadrinho de 3–4 quadros | Abertura de cada tema (na pílula) | Dar contexto e vontade de resolver |
| Quadro de história | Antes do enunciado das questões-história | A questão continua a história |
| Animação curta | Exemplo resolvido da pílula | Mostrar o conceito acontecendo (os ponteiros andando, a pizza sendo dividida) |
| Quadrinho de correção | Depois de um erro | Um personagem erra igual e descobre o porquê |
| Coleção de histórias | Ao aprender uma habilidade (a fazer) | Recompensa ligada ao aprender, não ao tempo de tela |

**Como são feitos:** desenhados em código (SVG), como a coruja e as figuras do app. O personagem sai igual em todo quadro e em todo aparelho, funciona sem internet e não depende de imagem gerada por IA. Os balões são texto de verdade: nítidos, lidos em voz alta ("Ouvir a história") e pelo leitor de tela.

## Cuidados

- **Divertido sem virar passatempo.** A história serve ao conteúdo. A medida de sucesso é acertar na revisão dias depois, não o tempo de uso.
- **Motivação sem armadilha (ECA Digital).** Sem sequência que gere culpa, sem episódio liberado por tempo de uso, sem prêmio surpresa. Libera-se a história por aprender.
- **Leitura e movimento.** Toda história tem narração; com "menos movimento" ligado no aparelho, as animações mostram direto o resultado.
- **Volume de conteúdo.** Uma história boa por habilidade vale mais do que muitas fracas. Começar pelas aberturas de tema e pelas pílulas.

## Protótipo (v0.7, 02/12/2026): ler as horas

Para testar o conceito com a aluna antes de mudar o app inteiro, numa habilidade só ("Horas em relógio analógico e digital", 3º ano):

- **Abertura:** "A excursão ao museu", 4 quadros. Lia precisa pegar o ônibus das 8h15, confunde os ponteiros e a coruja ensina a contar de 5 em 5.
- **Animação:** no exemplo resolvido, os ponteiros andam de 8h00 a 8h15 e os minutos aparecem contados (5, 10, 15).
- **3 questões-história:** chegada ao museu (8h45), hora do lanche (escolher o relógio das 10h30) e volta para a escola (11h + 30 minutos). São as primeiras na prática da pílula.
- **Correção:** depois de um erro em horas, a tira "O Téo também confundiu".

Onde está no código: `app/src/conteudo/historias.ts` (as histórias como dados), `app/src/historias/` (desenho e animação), `app/src/dados/questoes-historias.json` (questões) e `app/src/motor/historias.test.ts` (confere os gabaritos lendo os ponteiros).

### Como avaliar com ela (1–2 semanas)

| Pergunta | Como observar |
| --- | --- |
| Ela quer continuar? | Pede outra história, volta à pílula sem ser chamada, comenta os personagens |
| Ela entende melhor? | Acerto nas questões de horas antes × depois; erra menos o "trocar os ponteiros" |
| Ela lembra depois? | Acerto nas horas no treino do dia, 3 a 7 dias depois |
| Algo atrapalha? | Texto do balão longo demais, quadro pequeno no tablet, animação lenta |

Se der certo, o próximo passo é uma história por habilidade do 3º ano, começando pelas que ela mais erra, e a escolha "o que a turma está estudando" no painel.

## O que não muda

Motor (pontuação, sinais de cansaço, tamanho adaptativo, progressão), banco de questões e coleções, pílulas, correção comentada, Projeto de Vida, visual de caderno, funcionamento sem internet, painel com PIN e cópia de segurança.

## A fazer (fora do protótipo)

- Escolha "o que a turma está estudando" no painel, no lugar do campo Positivo.
- Simulado do bimestre, montado a partir dessas habilidades.
- Revisão espaçada: o conteúdo volta dias depois.
- Coleção de histórias liberadas por aprendizado.
- Revisão às cegas do lote 2 antes de ampliar o uso.
- Guardar as respostas durante a sessão (hoje só no fim; uma atualização do app no meio de um simulado perde o andamento).
