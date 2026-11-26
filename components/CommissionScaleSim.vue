<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  B2B2C_ASSUMPTIONS,
  calculateReferralTransaction,
  roundCents,
} from '../data/businessModel'
import {
  OPEX_RECONCILIATION_REFERENCE,
  formatBRL,
  formatIntegerPT,
  formatPercentPT,
} from '../data/finance'
import StatusBadge from './StatusBadge.vue'

const volumePresets = [1_000, 5_000, 10_000, 20_000]

// Inicia exatamente na simulação solicitada de 10.000 comissões no mês
const monthlyCommissions = ref<number>(10_000)
const netTicket = ref<number>(B2B2C_ASSUMPTIONS.referenceNetTicket) // R$ 120
const commissionPct = ref<number>(10) // 10%
const discountPct = ref<number>(15) // 15%
const activePartners = ref<number>(300)

const originalPrice = computed(() => {
  const rate = discountPct.value / 100
  return rate >= 0.95 ? netTicket.value : roundCents(netTicket.value / (1 - rate))
})

const sim = computed(() =>
  calculateReferralTransaction({
    originalPrice: originalPrice.value,
    discountRate: discountPct.value / 100,
    commissionRate: commissionPct.value / 100,
    acessibilizeShareRate: 1.0,
    monthlyTransactions: monthlyCommissions.value,
  }),
)

const annualizedCommissionRev = computed(() =>
  roundCents(sim.value.monthlyAcessibilizeCommissionRevenue * 12),
)

const teamPayrollCoveragePct = computed(() =>
  roundCents(
    (annualizedCommissionRev.value / OPEX_RECONCILIATION_REFERENCE.teamAnnualCost) * 100,
  ),
)

const totalOpexCoveragePct = computed(() =>
  roundCents(
    (annualizedCommissionRev.value / OPEX_RECONCILIATION_REFERENCE.totalAnnualOpex) * 100,
  ),
)

const avgReferralsPerPartnerMonth = computed(() =>
  activePartners.value > 0
    ? (monthlyCommissions.value / activePartners.value).toFixed(1).replace('.', ',')
    : '0',
)

const comparisonVolumes = computed(() =>
  volumePresets.map((vol) => {
    const monthlyRev = roundCents(vol * sim.value.acessibilizeRevenuePerTx)
    return {
      volume: vol,
      monthlyRev,
      annualRev: roundCents(monthlyRev * 12),
      widthPct: Math.min(100, Math.round((vol / 20_000) * 100)),
    }
  }),
)

function selectVolumePreset(vol: number) {
  monthlyCommissions.value = vol
}
</script>

<template>
  <div class="comm-sim-root">
    <!-- Coluna esquerda: Seletor de Lote (destaque 10.000/mês) + Sliders -->
    <div class="sim-controls ed-panel">
      <div class="ctrl-head">
        <div>
          <span class="ctrl-kicker">Escala Mensal de Cupons Conciliados</span>
          <h3 class="ctrl-title">Simulador de 10.000 comissões / mês</h3>
        </div>
        <StatusBadge status="Hipótese financeira" />
      </div>

      <!-- Atalhos rápidos de lote -->
      <div class="preset-pills" role="group" aria-label="Volumes de referência de comissões no mês">
        <button
          v-for="vol in volumePresets"
          :key="vol"
          type="button"
          class="vol-pill mono-num"
          :class="{ 'is-active': monthlyCommissions === vol }"
          @click="selectVolumePreset(vol)"
        >
          {{ formatIntegerPT(vol) }}/mês
        </button>
      </div>

      <div class="sliders-stack">
        <label class="s-field">
          <div class="s-row">
            <span>Comissões válidas conciliadas no mês</span>
            <strong class="mono-num">{{ formatIntegerPT(monthlyCommissions) }}</strong>
          </div>
          <input
            v-model.number="monthlyCommissions"
            type="range"
            min="1000"
            max="25000"
            step="500"
            class="ed-range"
            aria-label="Quantidade de comissões no mês"
          />
        </label>

        <label class="s-field">
          <div class="s-row">
            <span>Ticket médio líquido pago ao parceiro</span>
            <strong class="mono-num">{{ formatBRL(netTicket, 2) }}</strong>
          </div>
          <input
            v-model.number="netTicket"
            type="range"
            min="50"
            max="250"
            step="5"
            class="ed-range"
            aria-label="Ticket médio líquido em reais"
          />
        </label>

        <label class="s-field">
          <div class="s-row">
            <span>Taxa de comissão (100% Acessibilize)</span>
            <strong class="mono-num">{{ formatPercentPT(commissionPct, 1) }}</strong>
          </div>
          <input
            v-model.number="commissionPct"
            type="range"
            min="5"
            max="15"
            step="0.5"
            class="ed-range"
            aria-label="Taxa contratual de comissão"
          />
        </label>

        <label class="s-field">
          <div class="s-row">
            <span>Rede ativa de estabelecimentos parceiros</span>
            <strong class="mono-num">{{ formatIntegerPT(activePartners) }} locais</strong>
          </div>
          <input
            v-model.number="activePartners"
            type="range"
            min="50"
            max="600"
            step="25"
            class="ed-range"
            aria-label="Quantidade de estabelecimentos parceiros"
          />
        </label>
      </div>

      <div class="density-callout">
        <span class="density-label">Densidade operacional exigida por parceiro:</span>
        <strong class="mono-num">{{ avgReferralsPerPartnerMonth }} indicações/mês</strong>
        <span class="density-sub">
          (~1,1 atendimento atribuído por dia em uma rede de {{ activePartners }} locais)
        </span>
      </div>
    </div>

    <!-- Coluna direita: Impacto financeiro de 10.000 comissões/mês com retenção de 100% -->
    <div class="sim-results ed-panel">
      <div class="res-head">
        <div>
          <span class="ctrl-kicker">Retenção Integral · 100% da Comissão no Acessibilize</span>
          <h3 class="ctrl-title">
            {{ formatIntegerPT(monthlyCommissions) }} indicações ×
            <span class="mono-num">{{ formatBRL(sim.acessibilizeRevenuePerTx, 2) }}</span> por uso
          </h3>
        </div>
      </div>

      <!-- 3 grandes indicadores do lote -->
      <div class="hero-kpis">
        <div class="h-kpi is-primary">
          <span class="h-label">Receita Mensal de Comissões</span>
          <strong class="h-val mono-num">{{
            formatBRL(sim.monthlyAcessibilizeCommissionRevenue)
          }}</strong>
          <span class="h-sub mono-num">
            Anualizada: {{ formatBRL(annualizedCommissionRev) }}/ano
          </span>
        </div>

        <div class="h-kpi">
          <span class="h-label">Economia Gerada aos Usuários</span>
          <strong class="h-val mono-num">{{
            formatBRL(sim.monthlyCustomerSavingsTotal)
          }}/mês</strong>
          <span class="h-sub">
            Desconto médio de {{ formatPercentPT(discountPct, 0) }} nas visitas
          </span>
        </div>

        <div class="h-kpi">
          <span class="h-label">Faturamento Líquido nos Parceiros</span>
          <strong class="h-val mono-num">{{
            formatBRL(sim.monthlyPartnerNetRetainedTotal)
          }}/mês</strong>
          <span class="h-sub mono-num">
            Bruto pago: {{ formatBRL(sim.monthlyPartnerTransactedVolume) }}/mês
          </span>
        </div>
      </div>

      <!-- Escada comparativa de tração -->
      <div class="scale-ladder">
        <div class="ladder-title">Curva de tração mensal da receita exclusiva de comissões</div>
        <div
          v-for="row in comparisonVolumes"
          :key="row.volume"
          class="ladder-row"
          :class="{ 'is-current': row.volume === monthlyCommissions }"
        >
          <span class="l-vol mono-num">{{ formatIntegerPT(row.volume) }}/mês</span>
          <div class="l-track">
            <div class="l-bar" :style="{ width: `${row.widthPct}%` }" />
          </div>
          <span class="l-rev mono-num">{{ formatBRL(row.monthlyRev) }}/mês</span>
          <span class="l-ann mono-num">{{ formatBRL(row.annualRev) }}/ano</span>
        </div>
      </div>

      <!-- Cobertura estrutural de custos apenas pelas comissões -->
      <div class="coverage-strip">
        <div class="cov-box">
          <span class="cov-label">Cobertura da folha anual (10 pessoas · R$ 1,008 mi)</span>
          <strong class="cov-num mono-num">{{ formatPercentPT(teamPayrollCoveragePct, 1) }}</strong>
        </div>
        <div class="cov-box">
          <span class="cov-label">Cobertura do OPEX Moderado de referência (R$ 1,850 mi/ano)</span>
          <strong class="cov-num mono-num">{{ formatPercentPT(totalOpexCoveragePct, 1) }}</strong>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.comm-sim-root {
  display: grid;
  grid-template-columns: 0.88fr 1.22fr;
  gap: 16px;
  flex: 1;
  min-height: 0;
}

.sim-controls,
.sim-results {
  padding: 15px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}

.ctrl-head,
.res-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.ctrl-kicker {
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent-green);
}

.ctrl-title {
  font-size: 18.5px !important;
  font-weight: 800 !important;
  margin: 2px 0 0 0 !important;
  color: var(--ink-primary);
}

.preset-pills {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}

.vol-pill {
  padding: 6px 8px;
  font-size: 12px;
  font-weight: 700;
  border-radius: 3px;
  border: 1px solid var(--border-line);
  background-color: #fafaf6;
  color: var(--ink-primary);
  cursor: pointer;
}

.vol-pill.is-active {
  background-color: var(--bg-petrol);
  border-color: var(--bg-petrol);
  color: #ffffff;
}

.sliders-stack {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.s-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.s-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-primary);
}

.s-row strong {
  color: var(--accent-green-strong);
}

.density-callout {
  background-color: #f4ebe0;
  border: 1px solid #dcc1a0;
  border-radius: 4px;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.density-label {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--accent-ochre-strong);
}

.density-callout strong {
  font-size: 16px;
  font-weight: 800;
  color: var(--ink-primary);
}

.density-sub {
  font-size: 11.5px;
  color: var(--ink-secondary);
}

.hero-kpis {
  display: grid;
  grid-template-columns: 1.08fr 0.96fr 0.96fr;
  gap: 10px;
}

.h-kpi {
  background-color: #fafaf6;
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.h-kpi.is-primary {
  background-color: var(--bg-petrol);
  border-color: var(--bg-petrol);
  color: #f7f7f2;
}

.h-label {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ink-secondary);
}

.h-kpi.is-primary .h-label {
  color: #9be0c5;
}

.h-val {
  font-size: 18px;
  font-weight: 800;
  color: var(--ink-primary);
  white-space: nowrap;
}

.h-kpi.is-primary .h-val {
  color: #ffffff;
}

.h-sub {
  font-size: 11.5px;
  color: var(--ink-secondary);
}

.h-kpi.is-primary .h-sub {
  color: #cde2d9;
}

.scale-ladder {
  background-color: #fafaf6;
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 10px 13px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ladder-title {
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--ink-secondary);
  margin-bottom: 2px;
}

.ladder-row {
  display: grid;
  grid-template-columns: 88px 1fr 122px 138px;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  padding: 3px 6px;
  border-radius: 3px;
}

.ladder-row.is-current {
  background-color: #e4f0eb;
  font-weight: 800;
}

.l-vol {
  color: var(--ink-primary);
  font-weight: 700;
}

.l-track {
  height: 10px;
  background-color: #e1e8e4;
  border-radius: 2px;
  overflow: hidden;
}

.l-bar {
  height: 100%;
  background-color: #2e8062;
}

.ladder-row.is-current .l-bar {
  background-color: #102d28;
}

.l-rev {
  text-align: right;
  font-weight: 700;
  color: var(--ink-primary);
}

.l-ann {
  text-align: right;
  color: var(--ink-secondary);
}

.coverage-strip {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.cov-box {
  background-color: var(--bg-subtle);
  border-left: 3px solid var(--accent-green);
  padding: 8px 12px;
  border-radius: 0 4px 4px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.cov-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--ink-primary);
}

.cov-num {
  font-size: 17px;
  font-weight: 800;
  color: var(--accent-green-strong);
}
</style>
