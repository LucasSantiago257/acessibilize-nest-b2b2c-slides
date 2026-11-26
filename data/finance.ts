import { B2B2C_ASSUMPTIONS, roundCents, type StatusTag } from './businessModel'

export type ScenarioKey = 'conservador' | 'moderado' | 'agressivo'
export type ProjectionYear = 2027 | 2028 | 2029

export interface ScenarioParameters {
  key: ScenarioKey
  label: string
  isReference?: boolean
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

export interface YearlyProjectionStep {
  year: ProjectionYear
  phaseLabel: string
  capitalsCount: number
  activeUsersMonthly: number
  plusConversionRate: number
  partnerCount: number
  completedReferralsMonthly: number
  monthlyAdsRevenue: number
  annualOpex: number
}

export interface YearlyComputedProjection extends YearlyProjectionStep {
  metrics: ScenarioComputedMetrics
  revenueGrowthYoYPct: number | null
  resultDeltaYoY: number | null
}

export const SCENARIOS_2029: Record<ScenarioKey, ScenarioParameters> = {
  conservador: {
    key: 'conservador',
    label: 'Conservador',
    subtitle: 'Adoção cautelosa de 2027 a 2029 até atingir equilíbrio nas 6 capitais',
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
      'Opera em investimento líquido em 2027 (−R$ 444,7 mil) e 2028 (−R$ 336,0 mil), alcançando superávit em 2029 (+R$ 331,2 mil/ano) com a maturação das 6 capitais.',
  },
  moderado: {
    key: 'moderado',
    label: 'Moderado (Referência)',
    isReference: true,
    subtitle: 'Cenário-base de referência: validação em 2027, virada em 2028 e escala em 2029',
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
      'Base de referência do plano: absorve o investimento inicial de 2027 (−R$ 279,6 mil), atinge superávit já no Nordeste em 2028 (+R$ 933,4 mil) e consolida +R$ 4,289 mi/ano em 2029.',
  },
  agressivo: {
    key: 'agressivo',
    label: 'Agressivo (Teto)',
    subtitle: 'Tração acelerada nas 3 fases — teto ilustrativo, não previsão garantida',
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
      'Teto exploratório de tração: equilíbrio positivo já no 1º ano (+R$ 128,6 mil em 2027), forte expansão em 2028 (+R$ 2,913 mi) e R$ 12,324 mi/ano de receita bruta em 2029.',
  },
}

export const SCENARIO_TRAJECTORIES_2027_2029: Record<ScenarioKey, YearlyProjectionStep[]> = {
  conservador: [
    {
      year: 2027,
      phaseLabel: 'Salvador (Piloto)',
      capitalsCount: 1,
      activeUsersMonthly: 15_000,
      plusConversionRate: 0.03,
      partnerCount: 15,
      completedReferralsMonthly: 200,
      monthlyAdsRevenue: 1_500,
      annualOpex: 680_000,
    },
    {
      year: 2028,
      phaseLabel: '+ Fortaleza e Recife',
      capitalsCount: 3,
      activeUsersMonthly: 42_000,
      plusConversionRate: 0.04,
      partnerCount: 50,
      completedReferralsMonthly: 550,
      monthlyAdsRevenue: 3_500,
      annualOpex: 1_150_000,
    },
    {
      year: 2029,
      phaseLabel: '+ SP, RJ e BH (6 capitais)',
      capitalsCount: 6,
      activeUsersMonthly: 80_000,
      plusConversionRate: 0.05,
      partnerCount: 100,
      completedReferralsMonthly: 1_000,
      monthlyAdsRevenue: 6_000,
      annualOpex: 1_500_000,
    },
  ],
  moderado: [
    {
      year: 2027,
      phaseLabel: 'Salvador (Piloto)',
      capitalsCount: 1,
      activeUsersMonthly: 25_000,
      plusConversionRate: 0.04,
      partnerCount: 30,
      completedReferralsMonthly: 400,
      monthlyAdsRevenue: 2_500,
      annualOpex: 780_000,
    },
    {
      year: 2028,
      phaseLabel: '+ Fortaleza e Recife',
      capitalsCount: 3,
      activeUsersMonthly: 80_000,
      plusConversionRate: 0.065,
      partnerCount: 90,
      completedReferralsMonthly: 1_400,
      monthlyAdsRevenue: 7_000,
      annualOpex: 1_380_000,
    },
    {
      year: 2029,
      phaseLabel: '+ SP, RJ e BH (6 capitais)',
      capitalsCount: 6,
      activeUsersMonthly: 180_000,
      plusConversionRate: 0.08,
      partnerCount: 200,
      completedReferralsMonthly: 3_000,
      monthlyAdsRevenue: 15_000,
      annualOpex: 1_850_000,
    },
  ],
  agressivo: [
    {
      year: 2027,
      phaseLabel: 'Salvador (Piloto)',
      capitalsCount: 1,
      activeUsersMonthly: 40_000,
      plusConversionRate: 0.055,
      partnerCount: 50,
      completedReferralsMonthly: 800,
      monthlyAdsRevenue: 4_500,
      annualOpex: 920_000,
    },
    {
      year: 2028,
      phaseLabel: '+ Fortaleza e Recife',
      capitalsCount: 3,
      activeUsersMonthly: 130_000,
      plusConversionRate: 0.08,
      partnerCount: 140,
      completedReferralsMonthly: 2_400,
      monthlyAdsRevenue: 12_000,
      annualOpex: 1_560_000,
    },
    {
      year: 2029,
      phaseLabel: '+ SP, RJ e BH (6 capitais)',
      capitalsCount: 6,
      activeUsersMonthly: 300_000,
      plusConversionRate: 0.1,
      partnerCount: 300,
      completedReferralsMonthly: 5_000,
      monthlyAdsRevenue: 25_000,
      annualOpex: 2_148_000,
    },
  ],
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

export function computeYearlyTrajectory(
  key: ScenarioKey,
  options?: { conversionMultiplier?: number; referralsMultiplier?: number },
): YearlyComputedProjection[] {
  const baseScenario = SCENARIOS_2029[key]
  const steps = SCENARIO_TRAJECTORIES_2027_2029[key]
  const convMult = options?.conversionMultiplier ?? 1
  const refMult = options?.referralsMultiplier ?? 1

  const results: YearlyComputedProjection[] = []

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i]
    const adjustedConversion = Math.min(0.25, Math.max(0.005, step.plusConversionRate * convMult))
    const adjustedReferrals = Math.max(0, Math.round(step.completedReferralsMonthly * refMult))

    const metrics = computeScenarioMetrics({
      ...baseScenario,
      activeUsersMonthly: step.activeUsersMonthly,
      plusConversionRate: adjustedConversion,
      partnerCount: step.partnerCount,
      completedReferralsMonthly: adjustedReferrals,
      monthlyAdsRevenue: step.monthlyAdsRevenue,
      annualOpex: step.annualOpex,
    })

    const prev = i > 0 ? results[i - 1] : null
    const revenueGrowthYoYPct =
      prev && prev.metrics.annualizedRevenue > 0
        ? roundCents(
            ((metrics.annualizedRevenue - prev.metrics.annualizedRevenue) /
              prev.metrics.annualizedRevenue) *
              100,
          )
        : null
    const resultDeltaYoY = prev
      ? roundCents(metrics.annualOperatingResult - prev.metrics.annualOperatingResult)
      : null

    results.push({
      ...step,
      plusConversionRate: adjustedConversion,
      completedReferralsMonthly: adjustedReferrals,
      metrics,
      revenueGrowthYoYPct,
      resultDeltaYoY,
    })
  }

  return results
}

export const OPEX_RECONCILIATION_REFERENCE = {
  scenarioKey: 'moderado' as ScenarioKey,
  totalAnnualOpex: 1_850_000,
  teamAnnualCost: 1_008_000,
  teamHeadcount: 10,
  teamBreakdown: '6 em engenharia (arquitetura, produto, QA/DevOps) + 4 moderadores dedicados',
  otherAnnualCosts: 842_000,
  reconciliationRule:
    'No cenário Moderado de referência, os R$ 1.850.000/ano de OPEX já incluem integralmente os R$ 1.008.000/ano da folha projetada de 10 pessoas somados a R$ 842.000/ano de cloud, CAC, B2B, suporte e LGPD.',
}

export const OPEX_RECONCILIATION_2029 = {
  totalAnnualOpex: 2_148_000,
  teamAnnualCost: 1_008_000,
  teamHeadcount: 10,
  teamBreakdown: '6 em engenharia (arquitetura, produto, QA/DevOps) + 4 moderadores dedicados',
  otherAnnualCosts: 1_140_000,
  reconciliationRule:
    'No teto Agressivo, os R$ 2.148.000/ano incorporam os R$ 1.008.000/ano da equipe somados a R$ 1.140.000/ano das demais despesas operacionais.',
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

export function getScenarioRevenueStreams(key: ScenarioKey = 'moderado'): RevenueStreamItem[] {
  const scenario = SCENARIOS_2029[key]
  const metrics = computeScenarioMetrics(scenario)
  const freeUsers = Math.max(0, scenario.activeUsersMonthly - metrics.plusSubscribers)
  const convPctLabel = formatPercentPT(scenario.plusConversionRate * 100, 0)

  return [
    {
      id: 'plus',
      name: 'Assinaturas Acessibilize Plus',
      categoryTag: 'B2C Recorrente',
      formulaLabel: `${formatIntegerPT(metrics.plusSubscribers)} assinantes (${convPctLabel} de ${formatIntegerPT(scenario.activeUsersMonthly)} ativos) × R$ 29,90/mês`,
      monthlyAmount: metrics.monthlyPlusRevenue,
      annualizedAmount: roundCents(metrics.monthlyPlusRevenue * 12),
      sharePct: metrics.sharesPct.plus,
      dependencyNote:
        'Com mensalidade de R$ 29,90, bastam 2 usos mensais com desconto médio de R$ 21,18 para o assinante recuperar o valor pago.',
    },
    {
      id: 'referrals',
      name: 'Comissão integral sobre descontos (100%)',
      categoryTag: 'B2B2C Transacional',
      formulaLabel: `${formatIntegerPT(scenario.completedReferralsMonthly)} resgates válidos × R$ 120,00 líquidos × 10% comissão (100% Acessibilize)`,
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
      formulaLabel: `${formatIntegerPT(scenario.partnerCount)} estabelecimentos de lazer × R$ 150,00/mês`,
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
      formulaLabel: `Meta ilustrativa na base gratuita (${formatIntegerPT(freeUsers)} usuários no Essencial)`,
      monthlyAmount: metrics.monthlyAdsRevenue,
      annualizedAmount: roundCents(metrics.monthlyAdsRevenue * 12),
      sharePct: metrics.sharesPct.ads,
      dependencyNote:
        'Mantém o acesso gratuito às informações essenciais de acessibilidade para toda a comunidade.',
    },
  ]
}

export function getAggressiveRevenueStreams(): RevenueStreamItem[] {
  return getScenarioRevenueStreams('agressivo')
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
