export type StatusTag =
  | 'Implementado'
  | 'Piloto proposto'
  | 'Meta 2029'
  | 'Hipótese financeira'

export interface VerifiedProductBaseline {
  city: string
  initialRealPlaces: number
  osmPlacesWithAccessibilityMetadata: number
  fictionalDemoPlaces: number
  dimensions: string[]
  categories: Array<{ name: string; count: number }>
  essentialPlanPrice: number
  plusPlanMonthlyPrice: number
}

export const PRODUCT_BASELINE: VerifiedProductBaseline = {
  city: 'Salvador / Região Metropolitana',
  initialRealPlaces: 761,
  osmPlacesWithAccessibilityMetadata: 346,
  fictionalDemoPlaces: 8,
  dimensions: ['Física', 'Visual', 'Auditiva'],
  categories: [
    { name: 'Cultura e lazer', count: 121 },
    { name: 'Serviços', count: 160 },
    { name: 'Alimentação', count: 160 },
    { name: 'Compras', count: 160 },
    { name: 'Parques e praças', count: 160 },
  ],
  essentialPlanPrice: 0,
  plusPlanMonthlyPrice: 29.9,
}

export interface B2B2CContractAssumptions {
  plusMonthlyPrice: number
  partnerMonthlyListingFee: number
  maxPlusDiscountRate: number
  referenceOriginalPrice: number
  referenceNetTicket: number
  referenceCommissionRate: number
  acessibilizeCommissionShare: number
  undeterminedCommissionShare: number
}

/**
 * Premissas contratuais do modelo B2B2C:
 * - Assinatura Acessibilize Plus: R$ 29,90/mês.
 * - O desconto concedido ao usuário é economia direta do cliente sobre o preço do estabelecimento,
 *   NÃO faturamento do Acessibilize.
 * - O Acessibilize retém 100% da comissão de indicação negociada sobre transações com desconto atribuídas.
 */
export const B2B2C_ASSUMPTIONS: B2B2CContractAssumptions = {
  plusMonthlyPrice: 29.9,
  partnerMonthlyListingFee: 150,
  maxPlusDiscountRate: 0.15,
  referenceOriginalPrice: 141.18,
  referenceNetTicket: 120.0,
  referenceCommissionRate: 0.1,
  acessibilizeCommissionShare: 1.0,
  undeterminedCommissionShare: 0.0,
}

export interface ReferralCalculationInput {
  originalPrice: number
  discountRate: number
  commissionRate: number
  acessibilizeShareRate?: number
  monthlyTransactions?: number
}

export interface ReferralCalculationResult {
  originalPrice: number
  discountRate: number
  customerSavings: number
  netPaidToPartner: number
  commissionRate: number
  totalReferralCommission: number
  acessibilizeShareRate: number
  acessibilizeRevenuePerTx: number
  undeterminedShareRate: number
  undeterminedCommissionPerTx: number
  partnerNetRetainedBeforeOtherCosts: number
  monthlyTransactions: number
  monthlyCustomerSavingsTotal: number
  monthlyAcessibilizeCommissionRevenue: number
  monthlyPartnerTransactedVolume: number
  monthlyPartnerNetRetainedTotal: number
}

export function roundCents(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function calculateReferralTransaction(
  input: ReferralCalculationInput,
): ReferralCalculationResult {
  const originalPrice = Math.max(0, roundCents(input.originalPrice))
  const discountRate = Math.min(Math.max(input.discountRate, 0), 0.5)
  const commissionRate = Math.min(Math.max(input.commissionRate, 0), 0.5)
  const acessibilizeShareRate = Math.min(
    Math.max(input.acessibilizeShareRate ?? B2B2C_ASSUMPTIONS.acessibilizeCommissionShare, 0),
    1,
  )
  const undeterminedShareRate = roundCents(1 - acessibilizeShareRate)
  const monthlyTransactions = Math.max(1, Math.round(input.monthlyTransactions ?? 1))

  // Cálculo 1: benefício ao consumidor (não compõe receita da plataforma)
  const customerSavings = roundCents(originalPrice * discountRate)
  const netPaidToPartner = roundCents(originalPrice - customerSavings)

  // Cálculo 2: comissão de indicação sobre o ticket líquido transacionado (100% Acessibilize)
  const totalReferralCommission = roundCents(netPaidToPartner * commissionRate)
  const acessibilizeRevenuePerTx = roundCents(totalReferralCommission * acessibilizeShareRate)
  const undeterminedCommissionPerTx = roundCents(
    totalReferralCommission - acessibilizeRevenuePerTx,
  )
  const partnerNetRetainedBeforeOtherCosts = roundCents(
    netPaidToPartner - totalReferralCommission,
  )

  return {
    originalPrice,
    discountRate,
    customerSavings,
    netPaidToPartner,
    commissionRate,
    totalReferralCommission,
    acessibilizeShareRate,
    acessibilizeRevenuePerTx,
    undeterminedShareRate,
    undeterminedCommissionPerTx,
    partnerNetRetainedBeforeOtherCosts,
    monthlyTransactions,
    monthlyCustomerSavingsTotal: roundCents(customerSavings * monthlyTransactions),
    monthlyAcessibilizeCommissionRevenue: roundCents(
      acessibilizeRevenuePerTx * monthlyTransactions,
    ),
    monthlyPartnerTransactedVolume: roundCents(netPaidToPartner * monthlyTransactions),
    monthlyPartnerNetRetainedTotal: roundCents(
      partnerNetRetainedBeforeOtherCosts * monthlyTransactions,
    ),
  }
}

export interface AttributionStep {
  id: number
  shortTitle: string
  actor: 'Parceiro de lazer' | 'Acessibilize' | 'Usuário' | 'Conciliação & Governança'
  description: string
  governanceRule: string
  status: StatusTag
}

export const B2B2C_FLOW_STEPS: AttributionStep[] = [
  {
    id: 1,
    shortTitle: 'Adesão e regras da oferta',
    actor: 'Parceiro de lazer',
    description:
      'Estabelecimento de lazer adere ao piloto e cadastra condições objetivas: percentual (até 15% no Plus), teto, dias elegíveis e validade.',
    governanceRule: 'Termos e restrições ficam visíveis antes do deslocamento do usuário.',
    status: 'Piloto proposto',
  },
  {
    id: 2,
    shortTitle: 'Divulgação patrocinada identificada',
    actor: 'Acessibilize',
    description:
      'A oferta aparece com selo explícito de conteúdo comercial/parceiro, separada dos relatos e das médias de acessibilidade.',
    governanceRule: 'Patrocínio nunca altera nota, ranking de acessibilidade nem histórico.',
    status: 'Piloto proposto',
  },
  {
    id: 3,
    shortTitle: 'Descoberta e comprovação elegível',
    actor: 'Usuário',
    description:
      'Pessoa consulta gratuitamente os dados físicos, visuais e auditivos; se elegível, apresenta código/QR ou informa indicação no local.',
    governanceRule: 'Acesso à informação essencial de acessibilidade permanece 100% gratuito.',
    status: 'Piloto proposto',
  },
  {
    id: 4,
    shortTitle: 'Validação e desconto no local',
    actor: 'Parceiro de lazer',
    description:
      'O estabelecimento valida a indicação no atendimento e concede o desconto acordado sobre o preço do serviço (transação ocorre no parceiro).',
    governanceRule: 'Desconto é economia direta do consumidor, não receita do Acessibilize.',
    status: 'Piloto proposto',
  },
  {
    id: 5,
    shortTitle: 'Registro mínimo para atribuição',
    actor: 'Conciliação & Governança',
    description:
      'Apenas o código da indicação, carimbo temporal e valor elegível necessário ao cálculo contratual são registrados para conciliação.',
    governanceRule: 'Minimização de dados pessoais em conformidade com a LGPD.',
    status: 'Piloto proposto',
  },
  {
    id: 6,
    shortTitle: 'Apuração integral da comissão (100%)',
    actor: 'Conciliação & Governança',
    description:
      'Sobre a venda com desconto atribuída, calcula-se a comissão contratada (ex.: 10% do ticket líquido) e o Acessibilize recebe 100% dessa comissão.',
    governanceRule: 'Separação contábil rigorosa entre GMV do parceiro, desconto do cliente e comissão.',
    status: 'Hipótese financeira',
  },
  {
    id: 7,
    shortTitle: 'Avaliação comunitária independente',
    actor: 'Usuário',
    description:
      'Após a visita, o usuário pode registrar estrelas (1 a 5) e recursos observados com total autonomia, inclusive avaliações críticas.',
    governanceRule: 'Parceiros pagantes não podem remover nem moderar relatos legítimos.',
    status: 'Implementado',
  },
]

export const NON_NEGOTIABLE_PRINCIPLES: Array<{ title: string; detail: string }> = [
  {
    title: 'Informação essencial gratuita',
    detail: 'Consulta a recursos e relatos de acessibilidade nunca exige assinatura.',
  },
  {
    title: 'Independência editorial absoluta',
    detail: 'Proibido vender notas, selos de acessibilidade, rankings ou ocultação de críticas.',
  },
  {
    title: 'Promoção não é certificação',
    detail: 'Oferta comercial é identificada como publicidade/benefício, jamais como laudo técnico.',
  },
  {
    title: 'LGPD e minimização de dados',
    detail: 'Sem coleta desnecessária de dados sensíveis de saúde/deficiência na conciliação.',
  },
]
