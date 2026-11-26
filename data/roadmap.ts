export type RoadmapStage = 'Piloto' | 'Operação' | 'Expansão'

export interface Action5W2H {
  id: string
  order: number
  stage: RoadmapStage
  what: string
  why: string
  where: string
  when: string
  who: string
  how: string
  howMuch: string
  startQuarterIndex: number // 0 = 2026 T4 ... 7 = 2029 S2
  spanColumns: number
  dependencyLabel: string
}

export const TIMELINE_COLUMNS = [
  '2026 T4',
  '2027 T1',
  '2027 T2',
  '2027 T3–T4',
  '2028 S1',
  '2028 S2',
  '2029 S1',
  '2029 S2',
]

export const ACTION_PLAN_5W2H: Action5W2H[] = [
  {
    id: 'validar-pcd',
    order: 1,
    stage: 'Piloto',
    what: 'Validar experiência com PcD',
    why: 'Garantir acessibilidade digital efetiva (leitores de tela, teclado, contraste) e utilidade prática dos critérios antes de escalar.',
    where: 'Salvador / sessões remotas assistidas',
    when: '2026 T4 – 2027 T1',
    who: 'Engenharia + moderadores',
    how: 'Testes supervisionados com pessoas com deficiência física, visual e auditiva, roteiro de tarefas e ciclo de correções.',
    howMuch: 'R$ 18.000 (bolsas de participação, logística adaptada e ferramentas assistivas)',
    startQuarterIndex: 0,
    spanColumns: 2,
    dependencyLabel: 'Base para evolução de UX e moderação',
  },
  {
    id: 'pilotar-parcerias',
    order: 2,
    stage: 'Piloto',
    what: 'Pilotar parcerias e cupons',
    why: 'Confirmar demanda real de usuários e viabilidade de margem para estabelecimentos no modelo B2B2C.',
    where: 'Salvador',
    when: '2027 T1–T2',
    who: 'Fundadores + engenharia',
    how: 'Adesão inicial de 5 a 20 estabelecimentos de lazer, cupons identificáveis e medição de taxa de resgate e satisfação.',
    howMuch: 'R$ 24.000 (prospecção comercial local, sinalização QR nos parceiros e operação assistida)',
    startQuarterIndex: 1,
    spanColumns: 2,
    dependencyLabel: 'Informa regras do motor de ofertas',
  },
  {
    id: 'gestao-ofertas',
    order: 3,
    stage: 'Operação',
    what: 'Implementar gestão de ofertas',
    why: 'Tornar a atribuição de vendas rastreável, auditável e segura para parceiros e plataforma.',
    where: 'Plataforma web / atendimento dos parceiros',
    when: '2027 T2–T3',
    who: 'Engenharia',
    how: 'Motor de regras contratuais, emissão de código/QR elegível, painel simplificado do parceiro, conciliação e travas antifraude.',
    howMuch: 'R$ 85.000 (ciclo dedicado de engenharia, painel B2B e infraestrutura cloud/D1)',
    startQuarterIndex: 2,
    spanColumns: 2,
    dependencyLabel: 'Requisito para cobrança de comissões',
  },
  {
    id: 'moderar-dados',
    order: 4,
    stage: 'Operação',
    what: 'Moderar e qualificar os dados',
    why: 'Proteger a confiança comunitária e mitigar risco reputacional por informações incorretas ou defasadas.',
    where: 'Comunidade / banco de dados compartilhado',
    when: '2027 contínuo (até 2029+)',
    who: '4 moderadores (estrutura operacional projetada)',
    how: 'Fila estruturada de revisão, tratamento de denúncias, reconciliação de divergências e preservação de histórico auditável.',
    howMuch: 'R$ 336.000/ano (4 moderadores dedicados integrados à folha de R$ 1.008.000/ano)',
    startQuarterIndex: 1,
    spanColumns: 7,
    dependencyLabel: 'Salvaguarda contínua de qualidade',
  },
  {
    id: 'expandir-nordeste',
    order: 5,
    stage: 'Expansão',
    what: 'Expandir para Nordeste',
    why: 'Validar replicabilidade operacional e comercial do modelo fora da praça de origem em polos culturais e turísticos próximos.',
    where: 'Fortaleza (CE) e Recife (PE)',
    when: '2028',
    who: 'Equipe projetada + parceiros institucionais locais',
    how: 'Importação reprodutível do OpenStreetMap, articulação com associações locais e aquisição B2B de lazer.',
    howMuch: 'R$ 160.000 (ativação nas 2 capitais, campanhas regionais e prospecção B2B)',
    startQuarterIndex: 4,
    spanColumns: 2,
    dependencyLabel: 'Exige piloto de Salvador validado',
  },
  {
    id: 'expandir-sudeste',
    order: 6,
    stage: 'Expansão',
    what: 'Expandir para Sudeste',
    why: 'Escalar base de assinantes Plus, parceiros de lazer e volume de indicações nos maiores mercados consumidores do país.',
    where: 'São Paulo (SP), Rio de Janeiro (RJ) e Belo Horizonte (MG)',
    when: '2029',
    who: 'Liderança + time técnico e comercial',
    how: 'Implantação gradual por capital, parcerias locais e aquisição digital disciplinada por métricas de retorno.',
    howMuch: 'R$ 480.000 (aquisição digital de usuários, implantação comercial nas 3 metrópoles e suporte)',
    startQuarterIndex: 6,
    spanColumns: 2,
    dependencyLabel: 'Condicionada às métricas do Nordeste',
  },
  {
    id: 'validar-sustentabilidade',
    order: 7,
    stage: 'Operação',
    what: 'Validar sustentabilidade',
    why: 'Confirmar empiricamente se receitas recorrentes e transacionais superam custos reais de operação com folga saudável.',
    where: 'Todas as capitais ativas',
    when: '2027–2029 (revisões trimestrais)',
    who: 'Gestão + operação financeira',
    how: 'Acompanhamento de CAC, LTV, conversão Plus, resgates válidos, inadimplência/conciliação e integridade dos relatos.',
    howMuch: 'R$ 42.000/ano (auditoria de conciliação financeira, contabilidade e conformidade LGPD)',
    startQuarterIndex: 2,
    spanColumns: 6,
    dependencyLabel: 'Gatilho de liberação de cada fase',
  },
]

export interface ExpansionCity {
  name: string
  uf: string
  phaseId: 'fase-0' | 'fase-1' | 'fase-2'
  svgX: number
  svgY: number
  labelOffsetX: number
  labelOffsetY: number
  currentStatusLabel: string
}

export interface ExpansionPhase {
  id: 'fase-0' | 'fase-1' | 'fase-2'
  badge: string
  window: string
  title: string
  statusTag: 'Implementado' | 'Meta 2029' | 'Piloto proposto'
  cities: string[]
  strategicGoal: string
  operationalScope: string
  validationMetrics: string[]
  integrityNote: string
}

export const EXPANSION_CITIES: ExpansionCity[] = [
  {
    name: 'Salvador',
    uf: 'BA',
    phaseId: 'fase-0',
    svgX: 372,
    svgY: 222,
    labelOffsetX: 14,
    labelOffsetY: 4,
    currentStatusLabel: 'Base inicial: 761 locais OSM (não certificados)',
  },
  {
    name: 'Fortaleza',
    uf: 'CE',
    phaseId: 'fase-1',
    svgX: 358,
    svgY: 138,
    labelOffsetX: 12,
    labelOffsetY: -6,
    currentStatusLabel: 'Planejada — Fase 1 (2028)',
  },
  {
    name: 'Recife',
    uf: 'PE',
    phaseId: 'fase-1',
    svgX: 398,
    svgY: 176,
    labelOffsetX: 12,
    labelOffsetY: 4,
    currentStatusLabel: 'Planejada — Fase 1 (2028)',
  },
  {
    name: 'Belo Horizonte',
    uf: 'MG',
    phaseId: 'fase-2',
    svgX: 332,
    svgY: 298,
    labelOffsetX: -12,
    labelOffsetY: -10,
    currentStatusLabel: 'Planejada — Fase 2 (2029)',
  },
  {
    name: 'Rio de Janeiro',
    uf: 'RJ',
    phaseId: 'fase-2',
    svgX: 354,
    svgY: 332,
    labelOffsetX: 14,
    labelOffsetY: 4,
    currentStatusLabel: 'Planejada — Fase 2 (2029)',
  },
  {
    name: 'São Paulo',
    uf: 'SP',
    phaseId: 'fase-2',
    svgX: 308,
    svgY: 344,
    labelOffsetX: -12,
    labelOffsetY: 16,
    currentStatusLabel: 'Planejada — Fase 2 (2029)',
  },
]

export const EXPANSION_PHASES: ExpansionPhase[] = [
  {
    id: 'fase-0',
    badge: 'Fase 0 — Origem',
    window: 'Atual – 2027',
    title: 'Salvador e Região Metropolitana',
    statusTag: 'Implementado',
    cities: ['Salvador (BA)'],
    strategicGoal:
      'Consolidar a base colaborativa existente, realizar testes assistidos com PcD e validar o piloto de 5 a 20 parceiros B2B2C.',
    operationalScope:
      'Plataforma ativa com 761 locais reais importados do OpenStreetMap (346 com metadados iniciais) + piloto futuro de cupons e moderação.',
    validationMetrics: [
      'Qualidade e recorrência de relatos nas dimensões física, visual e auditiva',
      'Taxa de resgate de cupons no piloto local e satisfação de usuários e estabelecimentos',
      'Comprovação da conciliação integral da comissão (100% Acessibilize) sem atrito operacional',
    ],
    integrityNote:
      'Única praça com base carregada hoje. Locais mapeados refletem dados abertos e relatos, não vistoria nem certificação oficial.',
  },
  {
    id: 'fase-1',
    badge: 'Fase 1 — Consolidação Regional',
    window: 'Meta 2028',
    title: 'Expansão Nordeste: Fortaleza e Recife',
    statusTag: 'Piloto proposto',
    cities: ['Fortaleza (CE)', 'Recife (PE)'],
    strategicGoal:
      'Testar a replicabilidade do pipeline de dados abertos, engajamento comunitário e aquisição de parceiros turísticos e culturais em novas capitais.',
    operationalScope:
      'Importação estruturada via OpenStreetMap, parcerias com associações locais de PcD e prospecção de restaurantes, museus e lazer.',
    validationMetrics: [
      'Tempo de ativação da malha inicial de locais e primeiros relatos locais por bairro',
      'Custo de aquisição de parceiros B2B fora da rede de origem dos fundadores',
      'Conversão Essencial → Plus (R$ 29,90) e índice de moderação dentro do SLA projetado',
    ],
    integrityNote:
      'Sem operação ativa no presente. Entrada condicionada ao sucesso dos testes de produto e conciliação em Salvador.',
  },
  {
    id: 'fase-2',
    badge: 'Fase 2 — Escala Nacional',
    window: 'Meta 2029',
    title: 'Grandes Capitais do Sudeste: SP, RJ e BH',
    statusTag: 'Meta 2029',
    cities: ['São Paulo (SP)', 'Rio de Janeiro (RJ)', 'Belo Horizonte (MG)'],
    strategicGoal:
      'Alcançar densidade crítica de usuários, assinaturas Plus e estabelecimentos parceiros para sustentar a estrutura operacional completa.',
    operationalScope:
      'Implantação progressiva nas três metrópoles, governança madura de dados com 4 moderadores e motor B2B2C consolidado.',
    validationMetrics: [
      'Evolução rumo aos cenários de 80 mil a 300 mil usuários ativos mensais nas 6 capitais',
      'Relação LTV/CAC saudável diante da maior competição publicitária no Sudeste',
      'Manutenção rigorosa da independência das notas frente ao crescimento de receitas B2B',
    ],
    integrityNote:
      'Horizonte de escala que fundamenta o exercício financeiro de 2029 (6 capitais somadas), sujeito a validação prévia.',
  },
]
