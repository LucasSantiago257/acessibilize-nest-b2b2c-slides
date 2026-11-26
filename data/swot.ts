export interface SwotQuadrant {
  id: 'forcas' | 'fraquezas' | 'oportunidades' | 'ameacas'
  code: 'S' | 'W' | 'O' | 'T'
  fofaLetter: 'F' | 'O' | 'F.' | 'A'
  title: string
  origin: 'Ambiente Interno' | 'Ambiente Externo'
  valence: 'Fator Favorável' | 'Risco / Limitação'
  synthesis: string[]
  fullPoints: Array<{ headline: string; detail: string }>
}

export const SWOT_QUADRANTS: SwotQuadrant[] = [
  {
    id: 'forcas',
    code: 'S',
    fofaLetter: 'F',
    title: 'Forças',
    origin: 'Ambiente Interno',
    valence: 'Fator Favorável',
    synthesis: [
      'Plataforma web operacional com mapa, filtros e avaliações separadas (física, visual e auditiva)',
      'Base inicial real de Salvador (761 locais OSM) com proveniência rastreável',
      'Desenho B2B2C que une impacto social e quatro frentes potenciais de receita',
    ],
    fullPoints: [
      {
        headline: 'Produto funcional já demonstrável',
        detail:
          'Mapa interativo, cadastro comunitário autenticado e médias independentes por dimensão já operam em banco compartilhado.',
      },
      {
        headline: 'Rastreabilidade da base de Salvador',
        detail:
          '761 locais reais extraídos do OpenStreetMap sob ODbL 1.0, separando dados originais de relatos comunitários.',
      },
      {
        headline: 'Proposta de valor bilateral',
        detail:
          'Conecta utilidade cotidiana para pessoas com deficiência à geração de demanda para estabelecimentos de lazer.',
      },
      {
        headline: 'Diversificação potencial de receitas',
        detail:
          'Arquitetura preparada para combinar Plus, divulgação B2B, comissão de indicação e publicidade (ainda a validar em mercado).',
      },
    ],
  },
  {
    id: 'fraquezas',
    code: 'W',
    fofaLetter: 'F.',
    title: 'Fraquezas',
    origin: 'Ambiente Interno',
    valence: 'Risco / Limitação',
    synthesis: [
      'Módulo comercial B2B2C, emissão de cupons e conciliação ainda não implementados',
      'Ausência atual de fila de moderação completa e de certificação técnica de locais',
      'Validação prática com PcD insuficiente e receitas/contratos ainda hipotéticos',
    ],
    fullPoints: [
      {
        headline: 'Motor B2B2C em estágio de proposta',
        detail:
          'Não há hoje emissão de cupons/QR, integração com caixa de parceiros nem apuração financeira automatizada.',
      },
      {
        headline: 'Lacuna de moderação e curadoria',
        detail:
          'Versão acadêmica atual não possui edição/exclusão moderada de relatos divergentes nem vistoria certificadora.',
      },
      {
        headline: 'Baixa validação empírica com usuários PcD',
        detail:
          'Necessidade prioritária de testes assistidos de usabilidade, leitores de tela e utilidade prática em campo.',
      },
      {
        headline: 'Premissas comerciais não testadas',
        detail:
          'Conversão Plus real, retenção, adesão de estabelecimentos e taxa de comissão carecem de histórico transacional.',
      },
    ],
  },
  {
    id: 'oportunidades',
    code: 'O',
    fofaLetter: 'O',
    title: 'Oportunidades',
    origin: 'Ambiente Externo',
    valence: 'Fator Favorável',
    synthesis: [
      'Demanda reprimida por informação confiável em lazer, gastronomia e turismo inclusivo',
      'Articulação com associações de PcD, universidades e trade turístico regional',
      'Rota clara de expansão: Salvador → Fortaleza/Recife → capitais do Sudeste',
    ],
    fullPoints: [
      {
        headline: 'Lazer e cultura inclusivos pouco atendidos',
        detail:
          'Consumidores e famílias enfrentam incerteza antes de sair; informação granular reduz atrito na escolha.',
      },
      {
        headline: 'Ecossistema institucional parceiro',
        detail:
          'Associações, coletivos e órgãos de turismo podem acelerar confiança comunitária e adesão de estabelecimentos.',
      },
      {
        headline: 'Escalabilidade para polos turísticos e urbanos',
        detail:
          'Replicação estruturada para Fortaleza e Recife (2028) e São Paulo, Rio e Belo Horizonte (2029).',
      },
      {
        headline: 'Patrocínio ético com benefício tangível',
        detail:
          'Espaço para ofertas transparentes que entreguem desconto real ao usuário sem distorcer avaliações.',
      },
    ],
  },
  {
    id: 'ameacas',
    code: 'T',
    fofaLetter: 'A',
    title: 'Ameaças',
    origin: 'Ambiente Externo',
    valence: 'Risco / Limitação',
    synthesis: [
      'Relatos imprecisos ou desatualizados podem afetar confiança e reputação',
      'Baixa adesão B2B ou margem comprimida após descontos e comissões',
      'Concorrência de grandes mapas/clubes de cupom, fraude de atribuição, CAC e LGPD',
    ],
    fullPoints: [
      {
        headline: 'Risco reputacional por dado desatualizado',
        detail:
          'Mudanças físicas nos estabelecimentos ou relatos equivocados frustram visitas sensíveis de acessibilidade.',
      },
      {
        headline: 'Atrito comercial na margem do parceiro',
        detail:
          'Combinar desconto ao cliente (até 15%) com comissão de indicação exige calibragem fina por segmento.',
      },
      {
        headline: 'Incumbentes de mapas e plataformas de desconto',
        detail:
          'Grandes players detêm tráfego massivo, exigindo diferenciação pela profundidade em acessibilidade nas 3 dimensões.',
      },
      {
        headline: 'Custos regulatórios, CAC e risco de fraude',
        detail:
          'Crescimento eleva exigências de proteção de dados (LGPD), custo de aquisição e tentativas de resgate indevido.',
      },
    ],
  },
]

export interface SwotCrossStrategy {
  code: 'FO' | 'FA' | 'DO' | 'DA'
  pairLabel: string
  title: string
  strategicDecision: string
  concreteDeliverable: string
  window: string
  priority: 'Imediata' | 'Estruturante' | 'Pré-escala'
}

export const SWOT_CROSS_STRATEGIES: SwotCrossStrategy[] = [
  {
    code: 'FO',
    pairLabel: 'Forças × Oportunidades (Ofensiva)',
    title: 'Alavancar ativo real de Salvador para fechar pilotos regionais',
    strategicDecision:
      'Usar o produto funcional e os 761 locais mapeados como vitrine concreta para negociar os primeiros 5 a 20 parceiros de lazer e alianças com associações.',
    concreteDeliverable: 'Piloto comercial assistido em Salvador com parceiros fundadores.',
    window: '2027 T1–T2',
    priority: 'Imediata',
  },
  {
    code: 'FA',
    pairLabel: 'Forças × Ameaças (Confronto e Blindagem)',
    title: 'Isolar patrocínio das avaliações e auditar proveniência',
    strategicDecision:
      'Blindar a credibilidade da base separando visual e tecnicamente ofertas patrocinadas das médias de estrelas, mantendo rastreabilidade das fontes.',
    concreteDeliverable: 'Política de governança editorial + selo obrigatório de publicidade.',
    window: 'Contínuo desde 2027 T1',
    priority: 'Estruturante',
  },
  {
    code: 'DO',
    pairLabel: 'Fraquezas × Oportunidades (Reforço)',
    title: 'Validar experiência com PcD e implantar moderação antes de escalar',
    strategicDecision:
      'Corrigir lacunas internas de validação com usuários PcD, fluxo de cupons e fila de moderação comunitária antes de abrir Fortaleza e Recife.',
    concreteDeliverable: 'Testes supervisionados com PcD + fila de moderação operacional.',
    window: '2026 T4 – 2027 T3',
    priority: 'Imediata',
  },
  {
    code: 'DA',
    pairLabel: 'Fraquezas × Ameaças (Defensiva)',
    title: 'Testar margem de comissão e antifraude em lote controlado',
    strategicDecision:
      'Validar elasticidade de desconto/comissão, regras LGPD e travas antifraude de resgate em escala local antes de comprometer OPEX nacional no Sudeste.',
    concreteDeliverable: 'Trava de aprovação financeira (CAC, LTV e conciliação) por fase.',
    window: '2027 T2 – 2028 T4',
    priority: 'Pré-escala',
  },
]
