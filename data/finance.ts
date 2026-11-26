import { B2B2C_ASSUMPTIONS, roundCents, type StatusTag } from './businessModel'

export type ScenarioKey = 'conservador' | 'moderado' | 'agressivo'

export interface ScenarioParameters {
  key: ScenarioKey
  label: string
  subtitle: string
  status: StatusTag
  activeUsersMonthly: number
  plusConversionRate: number
  partnerCount: number
  partnerMonthlyFee: number
  completedReferralsMonthly: number
  netAverageTicket: number
  referralCommissionRate: number
  acessibilizeCommissionShare: number
  monthlyAdsRevenue: number
  annualOpex: number
  narrativeNote: string
}

export interface ScenarioComputedMetrics {
  plusSubscribers: number
  monthlyPlusRevenue: number
  monthlyPartnerListingRevenue: number
  platformRevenuePerReferral: number
  monthlyReferralRevenue: number
  monthlyAdsRevenue: number
  monthlyTotalRevenue: number
  annualizedRevenue: number
  annualOpex: number
  annualOperatingResult: number
  operatingMarginPct: number
  sharesPct: {
    plus: number
    partnerListing: number
    referrals: number
    ads: number
  }
}

export const SCENARIOS_2029: Record<ScenarioKey, ScenarioParameters> = {
  conservador: {
    key: 'conservador',
    label: 'Conservador',
    subtitle: 'Tração inicial nas 6 capitais com conversão de 5% no Plus a R$ 29,90',
    status: 'Hipótese financeira',
    activeUsersMonthly: 80_000,
    plusConversionRate: 0.05,
    partnerCount: 100,
    partnerMonthlyFee: B2B2C_ASSUMPTIONS.partnerMonthlyListingFee,
    completedReferralsMonthly: 1_000,
    netAverageTicket: B2B2C_ASSUMPTIONS.referenceNetTicket,
    referralCommissionRate: B2B2C_ASSUMPTIONS.referenceCommissionRate,
    acessibilizeCommissionShare: B2B2C_ASSUMPTIONS.acessibilizeCommissionShare,
    monthlyAdsRevenue: 6_000,
    annualOpex: 1_500_000,
    narrativeNote:
      'Com o ticket Plus a R$ 29,90 e 100% da comissão, 4.000 assinantes e 1.000 indicações/mês já superam o ponto de equilíbrio (+R$ 331,2 mil/ano). Abaixo de 3,6% de conversão, a operação entra em déficit.',
  },
  moderado: {
    key: 'moderado',
    label: 'Moderado',
    subtitle: 'Adoção intermediária consolidada com 14.400 assinantes e 3.000 comissões/mês',
    status: 'Hipótese financeira',
    activeUsersMonthly: 180_000,
    plusConversionRate: 0.08,
    partnerCount: 200,
    partnerMonthlyFee: B2B2C_ASSUMPTIONS.partnerMonthlyListingFee,
    completedReferralsMonthly: 3_000,
    netAverageTicket: B2B2C_ASSUMPTIONS.referenceNetTicket,
    referralCommissionRate: B2B2C_ASSUMPTIONS.referenceCommissionRate,
    acessibilizeCommissionShare: B2B2C_ASSUMPTIONS.acessibilizeCommissionShare,
    monthlyAdsRevenue: 15_000,
    annualOpex: 1_850_000,
    narrativeNote:
      'Gera folga operacional robusta (+R$ 4,289 mi/ano) combinando 14.400 assinantes Plus (R$ 430,56 mil/mês), 200 parceiros e R$ 36 mil/mês de comissões integrais.',
  },
  agressivo: {
    key: 'agressivo',
    label: 'Agressivo (Meta 2029)',
    subtitle: 'Mês-modelo 2029 anualizado nas 6 capitais — meta hipotética, não garantida',
    status: 'Meta 2029',
    activeUsersMonthly: 300_000,
    plusConversionRate: 0.1,
    partnerCount: 300,
    partnerMonthlyFee: B2B2C_ASSUMPTIONS.partnerMonthlyListingFee,
    completedReferralsMonthly: 5_000,
    netAverageTicket: B2B2C_ASSUMPTIONS.referenceNetTicket,
    referralCommissionRate: B2B2C_ASSUMPTIONS.referenceCommissionRate,
    acessibilizeCommissionShare: B2B2C_ASSUMPTIONS.acessibilizeCommissionShare,
    monthlyAdsRevenue: 25_000,
    annualOpex: 2_148_000,
    narrativeNote:
      'Potencial ilustrativo de maturidade nas 6 capitais: R$ 1,027 mi/mês (R$ 12,324 mi anualizados) frente a R$ 2,148 mi de OPEX, antes de tributos sobre faturamento e taxas transacionais.',
  },
}

export function computeScenarioMetrics(params: ScenarioParameters): ScenarioComputedMetrics {
  const plusSubscribers = Math.round(params.activeUsersMonthly * params.plusConversionRate)
  const monthlyPlusRevenue = roundCents(plusSubscribers * B2B2C_ASSUMPTIONS.plusMonthlyPrice)
  const monthlyPartnerListingRevenue = roundCents(
    params.partnerCount * params.partnerMonthlyFee,
  )
  const platformRevenuePerReferral = roundCents(
    params.netAverageTicket *
      params.referralCommissionRate *
      params.acessibilizeCommissionShare,
  )
  const monthlyReferralRevenue = roundCents(
    params.completedReferralsMonthly * platformRevenuePerReferral,
  )
  const monthlyAdsRevenue = roundCents(params.monthlyAdsRevenue)

  const monthlyTotalRevenue = roundCents(
    monthlyPlusRevenue +
      monthlyPartnerListingRevenue +
      monthlyReferralRevenue +
      monthlyAdsRevenue,
  )
  const annualizedRevenue = roundCents(monthlyTotalRevenue * 12)
  const annualOpex = roundCents(params.annualOpex)
  const annualOperatingResult = roundCents(annualizedRevenue - annualOpex)
  const operatingMarginPct =
    annualizedRevenue > 0
      ? roundCents((annualOperatingResult / annualizedRevenue) * 100)
      : 0

  const safeDiv = (part: number) =>
    monthlyTotalRevenue > 0 ? roundCents((part / monthlyTotalRevenue) * 100) : 0

  return {
    plusSubscribers,
    monthlyPlusRevenue,
    monthlyPartnerListingRevenue,
    platformRevenuePerReferral,
    monthlyReferralRevenue,
    monthlyAdsRevenue,
    monthlyTotalRevenue,
    annualizedRevenue,
    annualOpex,
    annualOperatingResult,
    operatingMarginPct,
    sharesPct: {
      plus: safeDiv(monthlyPlusRevenue),
      partnerListing: safeDiv(monthlyPartnerListingRevenue),
      referrals: safeDiv(monthlyReferralRevenue),
      ads: safeDiv(monthlyAdsRevenue),
    },
  }
}

export const OPEX_RECONCILIATION_2029 = {
  totalAnnualOpex: 2_148_000,
  teamAnnualCost: 1_008_000,
  teamHeadcount: 10,
  teamBreakdown: '6 em engenharia (arquitetura, produto, QA/DevOps) + 4 moderadores dedicados',
  otherAnnualCosts: 1_140_000,
  otherCostsBreakdown: [
    'Infraestrutura cloud, banco distribuído, segurança e adequação LGPD',
    'Marketing digital, aquisição de usuários (CAC) e lançamento em novas capitais',
    'Prospecção comercial B2B, operação de parcerias e conciliação de cupons',
    'Suporte ao usuário/parceiro, pesquisa com PcD, jurídico e contingências',
  ],
  reconciliationRule:
    'Os R$ 2.148.000/ano já incorporam integralmente os R$ 1.008.000/ano da folha projetada de 10 pessoas somados a R$ 1.140.000/ano das demais despesas operacionais.',
}

export interface RevenueStreamItem {
  id: 'plus' | 'partnerListing' | 'referrals' | 'ads'
  name: string
  categoryTag: string
  formulaLabel: string
  monthlyAmount: number
  annualizedAmount: number
  sharePct: number
  dependencyNote: string
}

export function getAggressiveRevenueStreams(): RevenueStreamItem[] {
  const metrics = computeScenarioMetrics(SCENARIOS_2029.agressivo)
  return [
    {
      id: 'plus',
      name: 'Assinaturas Acessibilize Plus',
      categoryTag: 'B2C Recorrente',
      formulaLabel: '30.000 assinantes (10% de 300 mil ativos) × R$ 29,90/mês',
      monthlyAmount: metrics.monthlyPlusRevenue,
      annualizedAmount: roundCents(metrics.monthlyPlusRevenue * 12),
      sharePct: metrics.sharesPct.plus,
      dependencyNote:
        'Com mensalidade de R$ 29,90, basta 2 usos mensais com desconto médio de R$ 21,18 para o assinante recuperar o valor pago.',
    },
    {
      id: 'referrals',
      name: 'Comissão integral sobre descontos (100%)',
      categoryTag: 'B2B2C Transacional',
      formulaLabel: '5.000 resgates válidos × R$ 120,00 líquidos × 10% comissão (100% Acessibilize)',
      monthlyAmount: metrics.monthlyReferralRevenue,
      annualizedAmount: roundCents(metrics.monthlyReferralRevenue * 12),
      sharePct: metrics.sharesPct.referrals,
      dependencyNote:
        'O Acessibilize recebe 100% da comissão negociada (R$ 12,00 por venda conciliada) — sem somar o ticket do parceiro nem o desconto do cliente.',
    },
    {
      id: 'partnerListing',
      name: 'Divulgação contratada por parceiros',
      categoryTag: 'B2B Mensalidade',
      formulaLabel: '300 estabelecimentos de lazer × R$ 150,00/mês',
      monthlyAmount: metrics.monthlyPartnerListingRevenue,
      annualizedAmount: roundCents(metrics.monthlyPartnerListingRevenue * 12),
      sharePct: metrics.sharesPct.partnerListing,
      dependencyNote:
        'Presença patrocinada identificada na plataforma, sem interferência nas notas ou nos filtros de acessibilidade.',
    },
    {
      id: 'ads',
      name: 'Publicidade no plano Essencial',
      categoryTag: 'Mídia Identificada',
      formulaLabel: 'Meta ilustrativa agregada na base gratuita (270 mil usuários no Essencial)',
      monthlyAmount: metrics.monthlyAdsRevenue,
      annualizedAmount: roundCents(metrics.monthlyAdsRevenue * 12),
      sharePct: metrics.sharesPct.ads,
      dependencyNote:
        'Mantém o acesso gratuito às informações essenciais de acessibilidade para toda a comunidade.',
    },
  ]
}

export function formatBRL(value: number, decimals = 0): string {
  const isNegative = value < 0
  const abs = Math.abs(value)
  const fixed = abs.toFixed(decimals)
  const [intPart, decPart] = fixed.split('.')
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  const core = decimals > 0 ? `${formattedInt},${decPart}` : formattedInt
  return isNegative ? `−R$ ${core}` : `R$ ${core}`
}

export function formatIntegerPT(value: number): string {
  const isNegative = value < 0
  const formatted = Math.round(Math.abs(value))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return isNegative ? `−${formatted}` : formatted
}

export function formatPercentPT(value: number, decimals = 1): string {
  const isNegative = value < 0
  const fixed = Math.abs(value).toFixed(decimals).replace('.', ',')
  return isNegative ? `−${fixed}%` : `${fixed}%`
}
