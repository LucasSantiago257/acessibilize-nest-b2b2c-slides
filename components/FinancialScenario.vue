<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  SCENARIOS_2029,
  computeScenarioMetrics,
  computeYearlyTrajectory,
  formatBRL,
  formatIntegerPT,
  formatPercentPT,
  type ScenarioKey,
} from '../data/finance'
import StatusBadge from './StatusBadge.vue'

// Inicia em 'moderado' como Base de Referência alinhada ao slide anterior
const selectedKey = ref<ScenarioKey>('moderado')
const conversionScalePct = ref<number>(100) // 100% = taxa base do cenário
const referralsScalePct = ref<number>(100) // 100% = volume base do cenário

const scenarioOrder: ScenarioKey[] = ['conservador', 'moderado', 'agressivo']

const baseScenario = computed(() => SCENARIOS_2029[selectedKey.value])

const isModifiedFromPreset = computed(
  () => conversionScalePct.value !== 100 || referralsScalePct.value !== 100,
)

const allPresetSummaries = computed(() =>
  scenarioOrder.map((key) => ({
    scenario: SCENARIOS_2029[key],
    metrics2029: computeScenarioMetrics(SCENARIOS_2029[key]),
  })),
)

const trajectory = computed(() =>
  computeYearlyTrajectory(selectedKey.value, {
    conversionMultiplier: conversionScalePct.value / 100,
    referralsMultiplier: referralsScalePct.value / 100,
  }),
)

const maxScale = computed(() => {
  const peak = Math.max(
    ...trajectory.value.map((y) => Math.max(y.metrics.annualizedRevenue, y.metrics.annualOpex)),
    2_200_000,
  )
  return peak * 1.06
})

const cagr2027To2029Pct = computed(() => {
  const r27 = trajectory.value[0]?.metrics.annualizedRevenue ?? 0
  const r29 = trajectory.value[2]?.metrics.annualizedRevenue ?? 0
  if (r27 <= 0 || r29 <= 0) return 0
  return (Math.pow(r29 / r27, 0.5) - 1) * 100
})

const totalDeltaRev27To29 = computed(() => {
  const r27 = trajectory.value[0]?.metrics.annualizedRevenue ?? 0
  const r29 = trajectory.value[2]?.metrics.annualizedRevenue ?? 0
  return r29 - r27
})

function selectScenario(key: ScenarioKey) {
  selectedKey.value = key
  conversionScalePct.value = 100
  referralsScalePct.value = 100
}

function resetSensitivity() {
  conversionScalePct.value = 100
  referralsScalePct.value = 100
}

function barWidthPct(val: number): string {
  return `${Math.min(100, Math.max(3, Math.round((val / maxScale.value) * 100)))}%`
}
</script>

<template>
  <div class="scenario-lab">
    <!-- Controle Segmentado: Conservador / Moderado (Referência) / Agressivo -->
    <div class="segmented-bar" role="tablist" aria-label="Seleção de cenários financeiros 2027 a 2029">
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
          <span class="seg-res mono-num">
            2029: {{ formatBRL(item.metrics2029.annualOperatingResult) }}
          </span>
        </div>
        <div class="seg-sub mono-num">
          {{ formatIntegerPT(item.scenario.activeUsersMonthly) }} ativos em 2029 · Receita
          {{ formatBRL(item.metrics2029.annualizedRevenue) }}/ano
        </div>
      </button>
    </div>

    <!-- Corpo principal: Evolução 2027 -> 2028 -> 2029 + Sensibilidade -->
    <div class="lab-body">
      <div class="trajectory-board ed-panel" role="tabpanel" aria-live="polite">
        <div class="board-head">
          <div>
            <span class="board-kicker">
              Curva Plurianual 2027–2029 ·
              {{ isModifiedFromPreset ? 'Sensibilidade Ajustada' : baseScenario.label }}
            </span>
            <h3 class="board-subtitle">{{ baseScenario.subtitle }}</h3>
          </div>
          <StatusBadge
            :status="isModifiedFromPreset ? 'Hipótese financeira' : baseScenario.status"
          />
        </div>

        <!-- 3 Colunas Comparativas: 2027, 2028 e 2029 -->
        <div class="years-grid">
          <div
            v-for="yr in trajectory"
            :key="yr.year"
            class="year-card"
            :class="{ 'is-2029': yr.year === 2029 }"
          >
            <div class="yr-top">
              <div>
                <strong class="yr-num mono-num">{{ yr.year }}</strong>
                <span class="yr-phase">{{ yr.phaseLabel }}</span>
              </div>
              <span v-if="yr.revenueGrowthYoYPct !== null" class="yoy-pill mono-num">
                +{{ formatPercentPT(yr.revenueGrowthYoYPct, 0) }} rec.
              </span>
              <span v-else class="yoy-pill is-base">Ano 1</span>
            </div>

            <div class="yr-drivers mono-num">
              <span>{{ Math.round(yr.activeUsersMonthly / 1000) }}k ativos</span>
              <span>·</span>
              <span>{{ formatIntegerPT(yr.metrics.plusSubscribers) }} Plus</span>
              <span>·</span>
              <span>{{ yr.partnerCount }} parc.</span>
            </div>

            <!-- Barras horizontais Receita vs OPEX -->
            <div class="yr-bars">
              <div class="mini-bar-group">
                <div class="mini-row">
                  <span>Receita</span>
                  <strong class="mono-num">{{ formatBRL(yr.metrics.annualizedRevenue) }}</strong>
                </div>
                <div class="mini-track">
                  <div
                    class="mini-fill is-rev"
                    :style="{ width: barWidthPct(yr.metrics.annualizedRevenue) }"
                  />
                </div>
              </div>

              <div class="mini-bar-group">
                <div class="mini-row">
                  <span>OPEX</span>
                  <strong class="mono-num">{{ formatBRL(yr.metrics.annualOpex) }}</strong>
                </div>
                <div class="mini-track">
                  <div
                    class="mini-fill is-cost"
                    :style="{ width: barWidthPct(yr.metrics.annualOpex) }"
                  />
                </div>
              </div>
            </div>

            <!-- Resultado do Ano -->
            <div
              class="yr-result"
              :class="yr.metrics.annualOperatingResult < 0 ? 'is-deficit' : 'is-surplus'"
            >
              <div class="res-line">
                <span class="res-lbl">Resultado</span>
                <strong class="res-val mono-num">{{
                  formatBRL(yr.metrics.annualOperatingResult)
                }}</strong>
              </div>
              <div class="res-sub mono-num">
                <span>Margem: {{ formatPercentPT(yr.metrics.operatingMarginPct, 1) }}</span>
                <span v-if="yr.resultDeltaYoY !== null">
                  Δ {{ yr.resultDeltaYoY >= 0 ? '+' : '' }}{{ formatBRL(yr.resultDeltaYoY) }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Síntese de variação acumulada 2027-2029 -->
        <div class="variation-footer">
          <div class="var-chips mono-num">
            <span>
              Expansão de receita (2027→2029):
              <strong>+{{ formatBRL(totalDeltaRev27To29) }}/ano</strong>
            </span>
            <span>
              CAGR (taxa composta anual):
              <strong>+{{ formatPercentPT(cagr2027To2029Pct, 1) }}/ano</strong>
            </span>
          </div>
          <p class="scenario-reading">{{ baseScenario.narrativeNote }}</p>
        </div>
      </div>

      <!-- Painel lateral de sensibilidade sobre toda a curva 2027-2029 -->
      <div class="sensitivity-panel ed-panel">
        <div class="sens-top">
          <span class="board-kicker">Sensibilidade da Curva (2027–2029)</span>
          <h3 class="sens-title">Estresse os 3 anos ao vivo</h3>
          <p class="sens-desc">
            Aplique um choque percentual sobre a conversão Plus ou sobre o volume de indicações em
            toda a trajetória 2027–2029.
          </p>
        </div>

        <div class="sens-controls">
          <label class="sens-field">
            <div class="sens-row">
              <span>Escala de conversão Plus</span>
              <strong class="mono-num">{{ conversionScalePct }}% do plano</strong>
            </div>
            <input
              v-model.number="conversionScalePct"
              type="range"
              min="40"
              max="140"
              step="5"
              class="ed-range"
              aria-label="Multiplicador percentual da taxa de conversão Plus nos 3 anos"
            />
          </label>

          <label class="sens-field">
            <div class="sens-row">
              <span>Escala de indicações/mês</span>
              <strong class="mono-num">{{ referralsScalePct }}% do plano</strong>
            </div>
            <input
              v-model.number="referralsScalePct"
              type="range"
              min="40"
              max="160"
              step="10"
              class="ed-range"
              aria-label="Multiplicador percentual das indicações concluídas nos 3 anos"
            />
          </label>

          <button
            type="button"
            class="sens-reset"
            :disabled="!isModifiedFromPreset"
            @click="resetSensitivity"
          >
            Restaurar curva padrão (100%)
          </button>
        </div>

        <div class="sens-premises">
          <div class="prem-title">Dinâmica 2027 → 2028 → 2029</div>
          <ul>
            <li><strong>2027:</strong> Salvador (1 praça, piloto e validação)</li>
            <li><strong>2028:</strong> + Fortaleza e Recife (3 capitais)</li>
            <li><strong>2029:</strong> + SP, RJ e BH (6 capitais ativas)</li>
            <li>Plus <strong class="mono-num">R$ 29,90</strong> · Comissão <strong class="mono-num">100% (R$ 12)</strong></li>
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
  gap: 10px;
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
  padding: 8px 13px;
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
  font-size: 13.8px;
  font-weight: 800;
}

.seg-res {
  font-size: 12.5px;
  font-weight: 800;
  color: var(--accent-green-strong);
}

.seg-btn.is-active .seg-res {
  color: #9be0c5;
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
  grid-template-columns: 1.52fr 0.72fr;
  gap: 14px;
  flex: 1;
  min-height: 0;
}

.trajectory-board,
.sensitivity-panel {
  padding: 13px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 9px;
}

.board-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.board-kicker {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent-green);
}

.board-subtitle {
  font-size: 15.5px !important;
  font-weight: 800 !important;
  margin: 2px 0 0 0 !important;
  color: var(--ink-primary);
}

.years-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  flex: 1;
}

.year-card {
  background-color: #fafaf6;
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 10px 11px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 7px;
}

.year-card.is-2029 {
  background-color: #f1f6f3;
  border-color: #9ec3b3;
}

.yr-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 6px;
}

.yr-num {
  display: block;
  font-size: 19px;
  font-weight: 800;
  color: var(--ink-primary);
  line-height: 1.05;
}

.yr-phase {
  display: block;
  font-size: 11px;
  font-weight: 700;
  color: var(--ink-secondary);
  margin-top: 2px;
}

.yoy-pill {
  font-size: 10.5px;
  font-weight: 800;
  padding: 2px 6px;
  border-radius: 3px;
  background-color: var(--accent-green-tint);
  color: var(--accent-green-strong);
  white-space: nowrap;
}

.yoy-pill.is-base {
  background-color: #e7ece9;
  color: var(--ink-secondary);
}

.yr-drivers {
  display: flex;
  justify-content: space-between;
  font-size: 10.8px;
  color: var(--ink-secondary);
  background-color: #efefea;
  padding: 3px 7px;
  border-radius: 3px;
}

.yr-bars {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mini-bar-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mini-row {
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--ink-secondary);
}

.mini-row strong {
  color: var(--ink-primary);
}

.mini-track {
  height: 8px;
  background-color: #e2e9e5;
  border-radius: 2px;
  overflow: hidden;
}

.mini-fill {
  height: 100%;
  transition: width 180ms ease;
}

.mini-fill.is-rev {
  background-color: #2e8062;
}

.mini-fill.is-cost {
  background-color: #c68d4f;
}

.yr-result {
  padding: 7px 9px;
  border-radius: 3px;
  border: 1px solid transparent;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.yr-result.is-surplus {
  background-color: #e3f0ea;
  border-color: #adcFC0;
}

.yr-result.is-deficit {
  background-color: var(--danger-tint);
  border-color: var(--danger-border);
}

.res-line {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 4px;
}

.res-lbl {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ink-secondary);
}

.res-val {
  font-size: 14.5px;
  font-weight: 800;
  color: var(--ink-primary);
}

.yr-result.is-surplus .res-val {
  color: var(--accent-green-strong);
}

.yr-result.is-deficit .res-val {
  color: var(--danger-ink);
}

.res-sub {
  display: flex;
  justify-content: space-between;
  font-size: 10.5px;
  color: var(--ink-secondary);
}

.variation-footer {
  border-top: 1px solid var(--border-line);
  padding-top: 7px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.var-chips {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-size: 11.8px;
  color: var(--ink-secondary);
}

.var-chips strong {
  color: var(--accent-green-strong);
}

.scenario-reading {
  font-size: 12.2px !important;
  line-height: 1.32 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}

.sens-title {
  font-size: 16.5px !important;
  font-weight: 800 !important;
  margin: 2px 0 3px 0 !important;
}

.sens-desc {
  font-size: 12px !important;
  line-height: 1.34 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}

.sens-controls {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.sens-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sens-row {
  display: flex;
  justify-content: space-between;
  font-size: 12.2px;
  font-weight: 700;
  color: var(--ink-primary);
}

.sens-reset {
  padding: 6px 10px;
  font-size: 11.8px;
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
  padding: 8px 11px;
}

.prem-title {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--ink-primary);
  margin-bottom: 4px;
}

.sens-premises ul {
  margin: 0 !important;
  padding-left: 15px !important;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sens-premises li {
  font-size: 11.5px !important;
  line-height: 1.3 !important;
  color: var(--ink-secondary);
}
</style>
