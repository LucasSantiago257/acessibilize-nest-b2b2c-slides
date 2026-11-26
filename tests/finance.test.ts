import { describe, expect, it } from 'vitest'
import {
  B2B2C_ASSUMPTIONS,
  PRODUCT_BASELINE,
  calculateReferralTransaction,
} from '../data/businessModel'
import { IMPACT_CANVAS_BLOCKS } from '../data/canvas'
import {
  OPEX_RECONCILIATION_2029,
  OPEX_RECONCILIATION_REFERENCE,
  SCENARIOS_2029,
  computeScenarioMetrics,
  computeYearlyTrajectory,
  getAggressiveRevenueStreams,
  getScenarioRevenueStreams,
} from '../data/finance'
import { ACTION_PLAN_5W2H, EXPANSION_CITIES } from '../data/roadmap'
import { SWOT_CROSS_STRATEGIES, SWOT_QUADRANTS } from '../data/swot'

describe('Consistência matemática e regras de negócio — Acessibilize UC NEST (Plus R$ 29,90 e 100% comissão)', () => {
  it('valida Plus a R$ 29,90 e retenção de 100% da comissão (R$ 12,00/indicação e R$ 120.000 em 10.000 comissões/mês)', () => {
    expect(B2B2C_ASSUMPTIONS.plusMonthlyPrice).toBe(29.9)
    expect(B2B2C_ASSUMPTIONS.acessibilizeCommissionShare).toBe(1.0)

    const tx = calculateReferralTransaction({
      originalPrice: B2B2C_ASSUMPTIONS.referenceOriginalPrice, // 141.18
      discountRate: 0.15,
      commissionRate: 0.1,
      acessibilizeShareRate: 1.0,
      monthlyTransactions: 10_000,
    })

    expect(tx.originalPrice).toBe(141.18)
    expect(tx.customerSavings).toBe(21.18)
    expect(tx.netPaidToPartner).toBe(120.0)
    expect(tx.totalReferralCommission).toBe(12.0)
    expect(tx.acessibilizeRevenuePerTx).toBe(12.0)
    expect(tx.undeterminedCommissionPerTx).toBe(0)
    expect(tx.partnerNetRetainedBeforeOtherCosts).toBe(108.0)
    // Em 10.000 comissões no mês, a receita mensal de comissão bate R$ 120.000/mês
    expect(tx.monthlyAcessibilizeCommissionRevenue).toBe(120_000)
    expect(tx.monthlyCustomerSavingsTotal).toBe(211_800)
  })

  it('valida o cenário Conservador 2029 atualizado (+R$ 331.200/ano)', () => {
    const m = computeScenarioMetrics(SCENARIOS_2029.conservador)
    expect(m.plusSubscribers).toBe(4_000)
    expect(m.monthlyPlusRevenue).toBe(119_600)
    expect(m.monthlyPartnerListingRevenue).toBe(15_000)
    expect(m.monthlyReferralRevenue).toBe(12_000)
    expect(m.monthlyAdsRevenue).toBe(6_000)
    expect(m.monthlyTotalRevenue).toBe(152_600)
    expect(m.annualizedRevenue).toBe(1_831_200)
    expect(m.annualOpex).toBe(1_500_000)
    expect(m.annualOperatingResult).toBe(331_200)
  })

  it('valida o cenário Moderado 2029 atualizado (+R$ 4.288.720/ano)', () => {
    const m = computeScenarioMetrics(SCENARIOS_2029.moderado)
    expect(m.plusSubscribers).toBe(14_400)
    expect(m.monthlyPlusRevenue).toBe(430_560)
    expect(m.monthlyPartnerListingRevenue).toBe(30_000)
    expect(m.monthlyReferralRevenue).toBe(36_000)
    expect(m.monthlyAdsRevenue).toBe(15_000)
    expect(m.monthlyTotalRevenue).toBe(511_560)
    expect(m.annualizedRevenue).toBe(6_138_720)
    expect(m.annualOpex).toBe(1_850_000)
    expect(m.annualOperatingResult).toBe(4_288_720)
  })

  it('valida a Meta 2029 Agressiva (R$ 1.027.000/mês, R$ 12.324.000/ano, R$ 10.176.000 resultado)', () => {
    const m = computeScenarioMetrics(SCENARIOS_2029.agressivo)
    expect(m.plusSubscribers).toBe(30_000)
    expect(m.monthlyPlusRevenue).toBe(897_000)
    expect(m.monthlyPartnerListingRevenue).toBe(45_000)
    expect(m.monthlyReferralRevenue).toBe(60_000)
    expect(m.monthlyAdsRevenue).toBe(25_000)
    expect(m.monthlyTotalRevenue).toBe(1_027_000)
    expect(m.annualizedRevenue).toBe(12_324_000)
    expect(m.annualOpex).toBe(2_148_000)
    expect(m.annualOperatingResult).toBe(10_176_000)
    expect(m.operatingMarginPct).toBe(82.57)

    const streams = getAggressiveRevenueStreams()
    const monthlySum = streams.reduce((acc, item) => acc + item.monthlyAmount, 0)
    expect(monthlySum).toBe(1_027_000)
  })

  it('reconcilia OPEX na base Moderada (R$ 1.850.000) e no teto Agressivo (R$ 2.148.000) e valida trajetória 2027-2029', () => {
    expect(
      OPEX_RECONCILIATION_REFERENCE.teamAnnualCost +
        OPEX_RECONCILIATION_REFERENCE.otherAnnualCosts,
    ).toBe(OPEX_RECONCILIATION_REFERENCE.totalAnnualOpex)
    expect(OPEX_RECONCILIATION_REFERENCE.totalAnnualOpex).toBe(
      SCENARIOS_2029.moderado.annualOpex,
    )

    const modStreams = getScenarioRevenueStreams('moderado')
    expect(modStreams.reduce((s, i) => s + i.monthlyAmount, 0)).toBe(511_560)

    const trajMod = computeYearlyTrajectory('moderado')
    expect(trajMod.map((t) => t.year)).toEqual([2027, 2028, 2029])
    expect(trajMod[0].metrics.annualOperatingResult).toBe(-279_600)
    expect(trajMod[1].metrics.annualOperatingResult).toBe(933_360)
    expect(trajMod[2].metrics.annualOperatingResult).toBe(4_288_720)
    expect(trajMod[1].revenueGrowthYoYPct).toBeGreaterThan(300)
    expect(trajMod[2].revenueGrowthYoYPct).toBeGreaterThan(150)

    expect(
      OPEX_RECONCILIATION_2029.teamAnnualCost + OPEX_RECONCILIATION_2029.otherAnnualCosts,
    ).toBe(OPEX_RECONCILIATION_2029.totalAnnualOpex)
    expect(OPEX_RECONCILIATION_2029.totalAnnualOpex).toBe(SCENARIOS_2029.agressivo.annualOpex)
  })

  it('contém exatamente os 11 nomes obrigatórios do Business Model Canvas de Impacto', () => {
    const expectedNames = [
      'Propósito da Missão',
      'Parceiros',
      'Atividades Chaves',
      'Recursos Chaves',
      'Oferta de Valor',
      'Relacionamento',
      'Canais de Vendas',
      'Segmento do Cliente',
      'Estruturas de Custos',
      'Fontes de Receita',
      'Impacto 4D',
    ]
    expect(IMPACT_CANVAS_BLOCKS).toHaveLength(11)
    expect(IMPACT_CANVAS_BLOCKS.map((b) => b.exactName)).toEqual(expectedNames)
  })

  it('verifica valores orçamentários concretos em R$ nas 7 ações 5W2H', () => {
    const categoryTotal = PRODUCT_BASELINE.categories.reduce((sum, c) => sum + c.count, 0)
    expect(categoryTotal).toBe(PRODUCT_BASELINE.initialRealPlaces)
    expect(SWOT_QUADRANTS).toHaveLength(4)
    expect(SWOT_CROSS_STRATEGIES.map((s) => s.code)).toEqual(['FO', 'FA', 'DO', 'DA'])
    expect(ACTION_PLAN_5W2H).toHaveLength(7)
    for (const action of ACTION_PLAN_5W2H) {
      expect(action.howMuch).toContain('R$')
      expect(action.howMuch.toLowerCase()).not.toContain('a orçar')
      expect(action.howMuch.toLowerCase()).not.toContain('exemplo')
    }
    expect(EXPANSION_CITIES).toHaveLength(6)
  })
})
