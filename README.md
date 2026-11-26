# Apresentação Interativa Slidev — Acessibilize (UC NEST · Entrega 2)

Apresentação web interativa desenvolvida em **Slidev + Vue 3 + TypeScript** para a banca da segunda fase da **UC NEST (Ânima)**, parceiros prospectivos e demonstrações de empreendedorismo de impacto.

> **Aviso importante sobre projeções acadêmicas:** os indicadores financeiros de 2029, taxas de conversão, volumes de cupons/indicações, estrutura futura de 10 colaboradores e cronograma de expansão nacional (2026–2029) constituem **hipóteses e metas exploratórias de planejamento acadêmico**, não resultados contábeis realizados nem contratos comerciais vigentes. O estado atual verificado no repositório oficial ([LucasSantiago257/acessibilize](https://github.com/LucasSantiago257/acessibilize)) compreende o web app funcional em Salvador com 761 locais reais iniciais do OpenStreetMap (ODbL 1.0) e simulação acadêmica dos planos Essencial/Plus.

---

## Sumário dos 15 Slides e Módulos Interativos

1. **Capa editorial** — Rota simbólica (`Pessoa → Acessibilize → Parceiro de lazer`)
2. **Problema e tese do negócio** (`ProblemThesis.vue`) — Assimetria informacional B2C e oportunidade B2B mediadas com isenção (Plus a R$ 29,90/mês)
3. **O circuito B2B2C** (`BusinessFlow.vue`) — Fluxo interativo das 7 etapas de atribuição, QR/código e salvaguardas de governança
4. **Como cada transação gera valor** (`ReferralEconomics.vue`) — Simulador com sliders separando desconto do cliente (até 15% Plus) da comissão contratada (100% Acessibilize = R$ 12,00 sobre R$ 120,00 líquidos)
5. **Simulação em escala: 10.000 comissões no mês** (`CommissionScaleSim.vue`) — Simulador de lote demonstrando R$ 120.000/mês (R$ 1.440.000/ano), economia gerada aos clientes e densidade por parceiro
6. **Business Model Canvas de Impacto (11 blocos)** (`ImpactCanvas.vue`) — Os 11 blocos exatos da UC NEST (incluindo *Propósito da Missão* e *Impacto 4D*) com inspetor lateral acessível por clique e teclado
7. **Canvas em três perguntas** (`CanvasSynthesis.vue`) — Síntese executiva (*Para quem? O que entregamos? Como sustentamos?*) e leitura 4D
8. **Matriz SWOT (FOFA)** (`SwotMatrix.vue`) — Quadrantes internos/externos clicáveis com detalhamento analítico
9. **Da SWOT à estratégia** (`SwotCrossBoard.vue`) — Decisões cruzadas `FO`, `FA`, `DO` e `DA` com entregáveis e janelas
10. **5W2H: visão de execução (2026–2029)** (`RoadmapTimeline.vue`) — Cronograma Gantt, dependências críticas e equipe projetada de 10 pessoas
11. **5W2H: plano de ação detalhado** (`ActionPlan.vue`) — Seletor das 7 iniciativas com os 7 campos (*What, Why, Where, When, Who, How, How much*) e orçamento dimensionado em R$
12. **Expansão geográfica: seis capitais** (`ExpansionMap.vue`) — Mapa esquemático SVG do Brasil e fases selecionáveis (`Salvador → Fortaleza/Recife → SP/RJ/BH`)
13. **Composição de Receita (Base Moderada)** (`RevenueMix.vue`) — Abertura de referência dos R$ 511.560/mês (R$ 6.138.720/ano) reconciliados com o OPEX Moderado de R$ 1.850.000/ano
14. **Evolução 2027–2029 e cenários financeiros** (`FinancialScenario.vue`) — Progressão anual 2027, 2028 e 2029 com variação YoY/CAGR para `Conservador`, `Moderado (Referência)` e `Agressivo` + sensibilidade ao vivo
15. **Fechamento: escalar sem comprometer a confiança** — Três compromissos inegociáveis e chamada final

---

## Como instalar e executar localmente

Requisitos: **Node.js 20.12+** (ou 22+) e **npm**.

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento interativo (Slidev)
npm run dev
```

A apresentação ficará disponível localmente (por padrão em `http://localhost:3030`). Use as setas do teclado (`←` / `→`), `Tab`, `Enter` ou o mouse para operar os controles interativos em cada lâmina. Pressione `p` para abrir o **Modo Apresentador** com as notas de fala de cada slide.

---

## Testes, Build Estática (SPA) e Pré-visualização

```bash
# Executar suíte automatizada de consistência financeira e integridade dos dados (Vitest)
npm test

# Compilar SPA estática interativa em dist/
npm run build

# Servir a build gerada em dist/ localmente (http://localhost:4173)
npm run preview

# Executar verificação end-to-end (Playwright: navegação, zero overflow em 1366x768 e 1920x1080 e interações)
npm run verify:e2e
```

> **Importante:** não abra `dist/index.html` diretamente via protocolo `file://`. Sirva sempre a pasta `dist/` por um servidor HTTP (`npm run preview`, Cloudflare Pages, Vercel, Netlify ou GitHub Pages). Se publicar em subdiretório (ex.: `/apresentacao-nest/`), compile com:
> ```bash
> npx slidev build slides.md --base /apresentacao-nest/
> ```

---

## Contingência: Exportação para PDF

Para gerar uma versão estática em PDF (útil apenas como material de contingência offline, pois arquivos PDF não preservam sliders e seletores Vue):

```bash
npm run export:pdf
```

Os componentes interativos foram projetados para exibir, em estado inicial/estático, o **exemplo de referência de R$ 120,00 líquidos** (Slide 04) e o **cenário Agressivo / Meta 2029** (Slides 12 e 13) com todas as ressalvas visíveis.

---

## Onde editar premissas e dados (Fonte Única da Verdade)

Nenhum número financeiro está duplicado manualmente nos componentes:

- `data/businessModel.ts` — Dados verificados da base atual de Salvador, premissas contratuais B2B2C (`100%` da comissão retida pelo Acessibilize, teto Plus de `15%`, preço Plus `R$ 29,90`) e função `calculateReferralTransaction()`.
- `data/finance.ts` — Parâmetros dos cenários `Conservador`, `Moderado` e `Agressivo`, reconciliação do OPEX anual (`R$ 2.148.000 = R$ 1.008.000 equipe + R$ 1.140.000 demais despesas`) e função `computeScenarioMetrics()`.
- `data/canvas.ts` — Conteúdo aprovado dos 11 blocos do Business Model Canvas de Impacto da UC NEST.
- `data/swot.ts` — Quadrantes SWOT (FOFA) e cruzamentos estratégicos `FO`, `FA`, `DO` e `DA`.
- `data/roadmap.ts` — As 7 ações do plano `5W2H` e fases de expansão nas 6 capitais.
- `styles/index.css` — Paleta editorial (`#F7F7F2`, `#102D28`, `#15322C`, `#2E8062`, `#C68D4F`), tipografia local (`Manrope` + `IBM Plex Mono`) e estados acessíveis de foco.
