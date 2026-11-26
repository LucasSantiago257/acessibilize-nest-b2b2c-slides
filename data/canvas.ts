import type { StatusTag } from './businessModel'

export interface CanvasBlock {
  id: string
  exactName: string
  code: string
  zone: 'proposito' | 'operacao' | 'valor' | 'mercado' | 'financeiro' | 'impacto'
  status: StatusTag
  shortSummary: string
  highlights: string[]
  governanceNote: string
}

/**
 * Os 11 blocos obrigatórios do Business Model Canvas de Impacto da UC NEST.
 * Os nomes em `exactName` seguem estritamente a nomenclatura exigida.
 */
export const IMPACT_CANVAS_BLOCKS: CanvasBlock[] = [
  {
    id: 'proposito-da-missao',
    exactName: 'Propósito da Missão',
    code: '01',
    zone: 'proposito',
    status: 'Implementado',
    shortSummary:
      'Reduzir barreiras informacionais e ampliar autonomia no acesso ao lazer e à cultura urbana.',
    highlights: [
      'Conectar informação verificável de acessibilidade física, visual e auditiva a oportunidades reais de participação social.',
      'Preservar o acesso gratuito aos dados essenciais como direito informacional do cidadão.',
    ],
    governanceNote: 'Norteia todas as decisões de produto e limita práticas comerciais predatórias.',
  },
  {
    id: 'parceiros',
    exactName: 'Parceiros',
    code: '02',
    zone: 'operacao',
    status: 'Piloto proposto',
    shortSummary:
      'Negócios de lazer, associações de PcD, universidades e turismo (prospectivos); base aberta OSM.',
    highlights: [
      'Parceiros prospectivos: restaurantes, museus, parques privados, operadores turísticos, associações de PcD e universidades.',
      'Infraestrutura e dados atuais: OpenStreetMap (fonte aberta ODbL) e Cloudflare (fornecedora técnica, sem parceria comercial formalizada).',
    ],
    governanceNote: 'Nenhuma marca comercial possui contrato assinado no estágio atual.',
  },
  {
    id: 'atividades-chaves',
    exactName: 'Atividades Chaves',
    code: '03',
    zone: 'operacao',
    status: 'Piloto proposto',
    shortSummary:
      'Engenharia do mapa, agregação e futura moderação de relatos, prospecção B2B e conciliação.',
    highlights: [
      'Evolução do web app, qualidade de dados e fila futura de moderação comunitária.',
      'Aquisição de estabelecimentos parceiros, gestão de campanhas/cupons e conciliação de indicações.',
      'Testes contínuos de usabilidade e acessibilidade digital com pessoas com deficiência.',
    ],
    governanceNote: 'Moderação e conciliação B2B2C entram antes da expansão geográfica.',
  },
  {
    id: 'recursos-chaves',
    exactName: 'Recursos Chaves',
    code: '04',
    zone: 'operacao',
    status: 'Implementado',
    shortSummary:
      'Web app funcional, 761 locais reais em Salvador, banco compartilhado e equipe projetada de 10.',
    highlights: [
      'Aplicação web operacional, banco relacional de relatos, propriedade intelectual e marca Acessibilize.',
      'Base inicial de 761 locais reais em Salvador (OSM) e histórico consentido de visitas.',
      'Estrutura operacional projetada para escala: 10 profissionais (6 engenharia + 4 moderadores).',
    ],
    governanceNote: 'Os 10 colaboradores compõem projeção orçamentária futura, não quadro atual.',
  },
  {
    id: 'oferta-de-valor',
    exactName: 'Oferta de Valor',
    code: '05',
    zone: 'valor',
    status: 'Piloto proposto',
    shortSummary:
      'Informação gratuita por dimensão + Plus R$ 29,90 até 15% off (B2C); canal mensurável (B2B).',
    highlights: [
      'Para pessoas (B2C): consulta gratuita de acessibilidade física, visual e auditiva; plano Plus (R$ 29,90/mês) sem anúncios, com recomendações e desconto de até 15% em parceiros elegíveis.',
      'Para empresas (B2B): divulgação qualificada para público interessado em lazer inclusivo e atribuição mensurável de clientes.',
    ],
    governanceNote: 'Desconto de até 15% depende de adesão, regras e disponibilidade de cada parceiro.',
  },
  {
    id: 'relacionamento',
    exactName: 'Relacionamento',
    code: '06',
    zone: 'mercado',
    status: 'Implementado',
    shortSummary:
      'Autosserviço comunitário, transparência em patrocínios, suporte B2B futuro e notas isentas.',
    highlights: [
      'Autosserviço web, colaboração comunitária aberta para relatos e experiência premium no Plus.',
      'Futuros acordos comerciais com suporte B2B dedicado e regras claras de exibição patrocinada.',
    ],
    governanceNote: 'Avaliações comunitárias permanecem independentes da relação comercial.',
  },
  {
    id: 'canais-de-vendas',
    exactName: 'Canais de Vendas',
    code: '07',
    zone: 'mercado',
    status: 'Piloto proposto',
    shortSummary:
      'Web app, páginas de parceiros, cupons/QR no piloto, redes de associações e prospecção B2B.',
    highlights: [
      'Plataforma web Acessibilize, vitrines identificadas de parceiros e campanhas digitais.',
      'Indicação institucional por associações e parceiros locais; código/QR verificável no piloto e abordagem comercial direta B2B.',
    ],
    governanceNote: 'A compra do serviço de lazer ocorre no estabelecimento parceiro, não no mapa.',
  },
  {
    id: 'segmento-do-cliente',
    exactName: 'Segmento do Cliente',
    code: '08',
    zone: 'mercado',
    status: 'Piloto proposto',
    shortSummary:
      'PcD física, visual e auditiva, acompanhantes e turistas (B2C); negócios de lazer (B2B).',
    highlights: [
      'Usuários B2C: pessoas com deficiência física, visual e auditiva, familiares/acompanhantes, moradores e turistas (Essencial e Plus).',
      'Clientes B2B: restaurantes, espaços culturais, parques privados e operadores turísticos como anunciantes e parceiros promocionais.',
    ],
    governanceNote: 'Modelo de dois lados mediado por atribuição transparente (B2B2C).',
  },
  {
    id: 'estruturas-de-custos',
    exactName: 'Estruturas de Custos',
    code: '09',
    zone: 'financeiro',
    status: 'Hipótese financeira',
    shortSummary:
      'Engenharia e moderação, cloud/segurança LGPD, CAC, prospecção e conciliação B2B2C.',
    highlights: [
      'Folha projetada de engenharia e moderação (R$ 1,008 mi/ano na estrutura de 10 profissionais).',
      'Infraestrutura cloud e banco, segurança/LGPD, aquisição de usuários, operação comercial B2B, conciliação e pesquisa com PcD (+R$ 842 mil/ano na referência Moderada).',
    ],
    governanceNote: 'OPEX anual de referência em 2029 (cenário Moderado): R$ 1.850.000/ano.',
  },
  {
    id: 'fontes-de-receita',
    exactName: 'Fontes de Receita',
    code: '10',
    zone: 'financeiro',
    status: 'Hipótese financeira',
    shortSummary:
      'Plus (R$ 29,90), mídia Essencial, divulgação B2B e 100% da comissão sobre descontos.',
    highlights: [
      'Assinatura Acessibilize Plus (R$ 29,90/mês) e publicidade identificada no plano Essencial.',
      'Mensalidade de divulgação de parceiros (R$ 150/mês hipotético) e 100% da comissão contratada sobre transações com desconto atribuídas.',
    ],
    governanceNote: 'O desconto concedido ao usuário nunca é contabilizado como receita.',
  },
  {
    id: 'impacto-4d',
    exactName: 'Impacto 4D',
    code: '11',
    zone: 'impacto',
    status: 'Meta 2029',
    shortSummary:
      'Social (autonomia), Cultural (lazer/turismo), Econômico (parceiros) e Ambiental (hipótese indireta).',
    highlights: [
      'Social: autonomia informacional e inclusão urbana de pessoas com deficiência e acompanhantes.',
      'Cultural: ampliação do acesso efetivo a museus, gastronomia, parques e roteiros turísticos.',
      'Econômico: fluxo qualificado para negócios locais e sustentabilidade financeira da plataforma.',
      'Ambiental: possível redução de deslocamentos urbanos frustrados — sem impacto ambiental comprovado.',
    ],
    governanceNote: 'Dimensão ambiental tratada com rigor acadêmico como hipótese não mensurada.',
  },
]

export const CANVAS_THREE_QUESTIONS = [
  {
    number: '01',
    question: 'Para quem geramos valor?',
    tag: 'Público & Mercado B2B2C',
    summary:
      'Articulamos uma demanda reprimida de informação confiável com estabelecimentos que buscam público qualificado.',
    items: [
      {
        label: 'Pessoas e acompanhantes (B2C)',
        text: 'PcD física, visual e auditiva, moradores e turistas consultam dados gratuitos ou assinam o Plus (R$ 29,90) por conveniência e descontos.',
      },
      {
        label: 'Estabelecimentos de lazer (B2B prospectivo)',
        text: 'Restaurantes, museus, parques e operadores turísticos ganham canal segmentado de divulgação e conversão mensurável.',
      },
    ],
  },
  {
    number: '02',
    question: 'O que entregamos com integridade?',
    tag: 'Produto, Canais & Recursos',
    summary:
      'Partimos de um ativo tecnológico já funcional em Salvador e adicionamos uma camada comercial auditável.',
    items: [
      {
        label: 'Base verificada hoje (Implementado)',
        text: 'Web app com 761 locais reais do OSM, notas independentes por dimensão (1–5 estrelas) e histórico colaborativo.',
      },
      {
        label: 'Camada B2B2C (Piloto proposto)',
        text: 'Vitrines patrocinadas identificadas, cupons/QR de até 15% no Plus e conciliação mínima sem venda de notas ou selos.',
      },
    ],
  },
  {
    number: '03',
    question: 'Como sustentamos o impacto 4D?',
    tag: 'Monetização & Governança',
    summary:
      'Diversificamos quatro linhas de receita para financiar moderação, tecnologia e expansão sem cobrar pelo dado essencial.',
    items: [
      {
        label: 'Equação financeira (Hipótese 2029)',
        text: 'Assinatura Plus (R$ 29,90), 100% da comissão sobre indicações com desconto, divulgação B2B e mídia no Essencial cobrem equipe e escala.',
      },
      {
        label: 'Impacto 4D equilibrado',
        text: 'Autonomia social, fruição cultural e geração de negócios locais, registrando efeito ambiental apenas como possibilidade não comprovada.',
      },
    ],
  },
]
