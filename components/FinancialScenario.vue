<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  SCENARIOS_2029,
  computeScenarioMetrics,
  formatBRL,
  formatIntegerPT,
  formatPercentPT,
  type ScenarioKey,
} from '../data/finance'
import StatusBadge from './StatusBadge.vue'

// Padrão inicia em 'agressivo' para que exportação PDF estática exiba a Meta 2029 de referência,
// mantendo os 3 cenários visíveis e selecionáveis ao vivo.
const selectedKey = ref<ScenarioKey>('agressivo')
const customPlusPct = ref<number>(SCENARIOS_2029.agressivo.plusConversionRate * 100)
const customReferrals = ref<number>(SCENARIOS_2029.agressivo.completedReferralsMonthly)

const scenarioOrder: ScenarioKey[] = ['conservador', 'moderado', 'agressivo']

const baseScenario = computed(() => SCENARIOS_2029[selectedKey.value])

const isModifiedFromPreset = computed(
  () =>
    Math.abs(customPlusPct.value - baseScenario.value.plusConversionRate * 100) > 0.01 ||
    customReferrals.value !== baseScenario.value.completedReferralsMonthly,
)

const activeParams = computed(() => ({
  ...baseScenario.value,
  plusConversionRate: customPlusPct.value / 100,
  completedReferralsMonthly: customReferrals.value,
}))

const activeMetrics = computed(() => computeScenarioMetrics(activeParams.value))

const allPresetSummaries = computed(() =>
  scenarioOrder.map((key) => ({
    scenario: SCENARIOS_2029[key],
    metrics: computeScenarioMetrics(SCENARIOS_2029[key]),
  })),
)

function selectScenario(key: ScenarioKey) {
  selectedKey.value = key
  customPlusPct.value = Math.round(SCENARIOS_2029[key].plusConversionRate * 100)
  customReferrals.value = SCENARIOS_2029[key].completedReferralsMonthly
}

function resetSensitivity() {
  selectScenario(selectedKey.value)
}

const maxBarScale = 13_500_000
const revenueBarPct = computed(() =>
  Math.min(100, Math.round((activeMetrics.value.annualizedRevenue / maxBarScale) * 100)),
)
const opexBarPct = computed(() =>
  Math.min(100, Math.round((activeMetrics.value.annualOpex / maxBarScale) * 100)),
)
</script>

<template>
  <div class="scenario-lab">
    <!-- Controle Segmentado: Conservador / Moderado / Agressivo -->
    <div class="segmented-bar" role="tablist" aria-label="Seleção de cenários financeiros 2029">
      <button
        v-for="item in allPresetSummaries"
        :key="item.scenario.key"
        type="button"
        role="tab"
        class="seg-btn"
        :class="{ 'is-active': selectedKey === item.scenario.key }"
        :aria-selected="selectedKey === item.scenario.key"
        @click="selectScenario(item.scenario.key)"
      >
        <div class="seg-top">
          <span class="seg-name">{{ item.scenario.label }}</span>
          <span
            class="seg-res mono-num"
            :class="{ 'is-negative': item.metrics.annualOperatingResult < 0 }"
          >
            {{ formatBRL(item.metrics.annualOperatingResult) }}/ano
          </span>
        </div>
        <div class="seg-sub mono-num">
          {{ formatIntegerPT(item.scenario.activeUsersMonthly) }} ativos · Conv.
          {{ formatPercentPT(item.scenario.plusConversionRate * 100, 0) }} · Receita
          {{ formatBRL(item.metrics.annualizedRevenue) }}
        </div>
      </button>
    </div>

    <!-- Corpo principal: KPIs + Gráfico comparativo + Sensibilidade ao vivo -->
    <div class="lab-body">
      <div class="metrics-board ed-panel" role="tabpanel" aria-live="polite">
        <div class="board-head">
          <div>
            <span class="board-kicker">
              Projeção Anualizada 2029 ·
              {{ isModifiedFromPreset ? 'Simulação de Sensibilidade' : baseScenario.label }}
            </span>
            <h3 class="board-subtitle">{{ baseScenario.subtitle }}</h3>
          </div>
          <StatusBadge
            :status="isModifiedFromPreset ? 'Hipótese financeira' : baseScenario.status"
          />
        </div>

        <!-- 4 KPIs principais -->
        <div class="kpi-grid">
          <div class="kpi-card">
            <span class="kpi-label">Receita Mensal</span>
            <strong class="kpi-val mono-num">{{
              formatBRL(activeMetrics.monthlyTotalRevenue)
            }}</strong>
            <span class="kpi-meta mono-num">
              {{ formatIntegerPT(activeMetrics.plusSubscribers) }} assinantes Plus
            </span>
          </div>

          <div class="kpi-card">
            <span class="kpi-label">Receita Anualizada</span>
            <strong class="kpi-val mono-num">{{
              formatBRL(activeMetrics.annualizedRevenue)
            }}</strong>
            <span class="kpi-meta">Mês-modelo × 12</span>
          </div>

          <div class="kpi-card">
            <span class="kpi-label">OPEX Anual Estimado</span>
            <strong class="kpi-val mono-num">{{ formatBRL(activeMetrics.annualOpex) }}</strong>
            <span class="kpi-meta">Equipe + cloud + CAC + B2B</span>
          </div>

          <div
            class="kpi-card"
            :class="
              activeMetrics.annualOperatingResult < 0 ? 'is-deficit' : 'is-surplus'
            "
          >
            <span class="kpi-label">Resultado Operacional Ilustrativo</span>
            <strong class="kpi-val mono-num">{{
              formatBRL(activeMetrics.annualOperatingResult)
            }}</strong>
            <span class="kpi-meta mono-num">
              Margem: {{ formatPercentPT(activeMetrics.operatingMarginPct, 2) }}
            </span>
          </div>
        </div>

        <!-- Comparação visual Receita vs OPEX + Abertura mensal -->
        <div class="comparison-bars">
          <div class="comp-row">
            <span class="comp-label">Receita Anualizada</span>
            <div class="comp-track">
              <div class="comp-fill is-rev" :style="{ width: `${revenueBarPct}%` }" />
            </div>
            <span class="comp-num mono-num">{{
              formatBRL(activeMetrics.annualizedRevenue)
            }}</span>
          </div>

          <div class="comp-row">
            <span class="comp-label">Despesas (OPEX)</span>
            <div class="comp-track">
              <div class="comp-fill is-cost" :style="{ width: `${opexBarPct}%` }" />
            </div>
            <span class="comp-num mono-num">{{ formatBRL(activeMetrics.annualOpex) }}</span>
          </div>
        </div>

        <div class="monthly-pills mono-num">
          <span>Plus: {{ formatBRL(activeMetrics.monthlyPlusRevenue) }}/mês</span>
          <span>Parceiros ({{ activeParams.partnerCount }}): {{ formatBRL(activeMetrics.monthlyPartnerListingRevenue) }}/mês</span>
          <span>Indicações: {{ formatBRL(activeMetrics.monthlyReferralRevenue) }}/mês</span>
          <span>Anúncios: {{ formatBRL(activeMetrics.monthlyAdsRevenue) }}/mês</span>
        </div>

        <p class="scenario-reading">{{ baseScenario.narrativeNote }}</p>
      </div>

      <!-- Painel lateral de sensibilidade ao vivo -->
      <div class="sensitivity-panel ed-panel">
        <div class="sens-top">
          <span class="board-kicker">Teste de Sensibilidade ao Vivo</span>
          <h3 class="sens-title">Ajuste conversão e indicações</h3>
          <p class="sens-desc">
            Teste como variações na adesão ao Plus ou no volume de cupons conciliados impactam o
            resultado anualizado.
          </p>
        </div>

        <div class="sens-controls">
          <label class="sens-field">
            <div class="sens-row">
              <span>Conversão Plus sobre ativos</span>
              <strong class="mono-num">{{ formatPercentPT(customPlusPct, 1) }}</strong>
            </div>
            <input
              v-model.number="customPlusPct"
              type="range"
              min="1"
              max="15"
              step="0.5"
              class="ed-range"
              aria-label="Sensibilidade da taxa de conversão Plus"
            />
          </label>

          <label class="sens-field">
            <div class="sens-row">
              <span>Indicações concluídas / mês</span>
              <strong class="mono-num">{{ formatIntegerPT(customReferrals) }}</strong>
            </div>
            <input
              v-model.number="customReferrals"
              type="range"
              min="0"
              max="15000"
              step="250"
              class="ed-range"
              aria-label="Sensibilidade de indicações concluídas por mês"
            />
          </label>

          <button
            type="button"
            class="sens-reset"
            :disabled="!isModifiedFromPreset"
            @click="resetSensitivity"
          >
            Restaurar valores do cenário {{ baseScenario.label }}
          </button>
        </div>

        <div class="sens-premises">
          <div class="prem-title">Premissas fixas desta visão</div>
          <ul>
            <li>Assinatura Plus: <strong class="mono-num">R$ 29,90/mês</strong></li>
            <li>Divulgação B2B: <strong class="mono-num">R$ 150/mês</strong> por parceiro</li>
            <li>Receita por indicação: <strong class="mono-num">R$ 12,00</strong> (100% da comissão)</li>
            <li>Sujeito a tributos e taxas transacionais no orçamento comercial</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scenario-lab {
  display: flex;
  flex-direction: column;
  gap: 11px;
  flex: 1;
  min-height: 0;
}

.segmented-bar {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.seg-btn {
  text-align: left;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 9px 13px;
  cursor: pointer;
  color: var(--ink-primary);
  transition: border-color 140ms ease, background-color 140ms ease;
}

.seg-btn:hover {
  border-color: var(--accent-green);
}

.seg-btn.is-active {
  background-color: var(--bg-petrol);
  border-color: var(--bg-petrol);
  color: #f7f7f2;
}

.seg-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 2px;
}

.seg-name {
  font-size: 14px;
  font-weight: 800;
}

.seg-res {
  font-size: 13px;
  font-weight: 800;
  color: var(--accent-green-strong);
}

.seg-res.is-negative {
  color: var(--danger-ink);
}

.seg-btn.is-active .seg-res {
  color: #9be0c5;
}

.seg-btn.is-active .seg-res.is-negative {
  color: #f5b5ae;
}

.seg-sub {
  font-size: 11.5px;
  color: var(--ink-secondary);
}

.seg-btn.is-active .seg-sub {
  color: #c2d6ce;
}

.lab-body {
  display: grid;
  grid-template-columns: 1.42fr 0.78fr;
  gap: 14px;
  flex: 1;
  min-height: 0;
}

.metrics-board,
.sensitivity-panel {
  padding: 14px 17px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}

.board-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.board-kicker {
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent-green);
}

.board-subtitle {
  font-size: 16.5px !important;
  font-weight: 800 !important;
  margin: 2px 0 0 0 !important;
  color: var(--ink-primary);
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 9px;
}

.kpi-card {
  background-color: #fafaf6;
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.kpi-card.is-surplus {
  background-color: #e6f2ec;
  border-color: #a9cebe;
}

.kpi-card.is-deficit {
  background-color: var(--danger-tint);
  border-color: var(--danger-border);
}

.kpi-label {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ink-secondary);
}

.kpi-val {
  font-size: 18px;
  font-weight: 800;
  color: var(--ink-primary);
}

.kpi-card.is-surplus .kpi-val {
  color: var(--accent-green-strong);
}

.kpi-card.is-deficit .kpi-val {
  color: var(--danger-ink);
}

.kpi-meta {
  font-size: 11px;
  color: var(--ink-secondary);
}

.comparison-bars {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.comp-row {
  display: grid;
  grid-template-columns: 128px 1fr 118px;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
}

.comp-label {
  font-weight: 700;
  color: var(--ink-primary);
}

.comp-track {
  height: 12px;
  background-color: #e4ebe7;
  border-radius: 2px;
  overflow: hidden;
}

.comp-fill {
  height: 100%;
  transition: width 180ms ease;
}

.comp-fill.is-rev {
  background-color: #2e8062;
}

.comp-fill.is-cost {
  background-color: #c68d4f;
}

.comp-num {
  text-align: right;
  font-weight: 700;
  color: var(--ink-primary);
}

.monthly-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 11.5px;
}

.monthly-pills span {
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-line);
  padding: 3px 8px;
  border-radius: 3px;
  color: var(--ink-primary);
}

.scenario-reading {
  font-size: 12.8px !important;
  line-height: 1.36 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
  border-top: 1px solid var(--border-line);
  padding-top: 7px;
}

.sens-title {
  font-size: 17px !important;
  font-weight: 800 !important;
  margin: 2px 0 4px 0 !important;
}

.sens-desc {
  font-size: 12.5px !important;
  line-height: 1.35 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}

.sens-controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sens-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sens-row {
  display: flex;
  justify-content: space-between;
  font-size: 12.8px;
  font-weight: 700;
  color: var(--ink-primary);
}

.sens-reset {
  padding: 7px 10px;
  font-size: 12px;
  font-weight: 700;
  border: 1px solid var(--border-strong);
  background-color: var(--bg-subtle);
  color: var(--ink-primary);
  border-radius: 3px;
  cursor: pointer;
}

.sens-reset:disabled {
  opacity: 0.48;
  cursor: default;
}

.sens-premises {
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 9px 11px;
}

.prem-title {
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--ink-primary);
  margin-bottom: 4px;
}

.sens-premises ul {
  margin: 0 !important;
  padding-left: 16px !important;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sens-premises li {
  font-size: 12px !important;
  line-height: 1.32 !important;
  color: var(--ink-secondary);
}
</style>
