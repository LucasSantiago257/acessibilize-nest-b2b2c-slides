<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  B2B2C_ASSUMPTIONS,
  calculateReferralTransaction,
} from '../data/businessModel'
import { formatBRL, formatIntegerPT, formatPercentPT } from '../data/finance'
import StatusBadge from './StatusBadge.vue'

const originalPrice = ref<number>(B2B2C_ASSUMPTIONS.referenceOriginalPrice) // 141.18
const discountPct = ref<number>(15) // 0 a 15%
const commissionPct = ref<number>(10) // 2 a 15%
const monthlyTransactions = ref<number>(5000)

const isReferenceState = computed(
  () =>
    Math.abs(originalPrice.value - B2B2C_ASSUMPTIONS.referenceOriginalPrice) < 0.01 &&
    discountPct.value === 15 &&
    commissionPct.value === 10 &&
    monthlyTransactions.value === 5000,
)

const calc = computed(() =>
  calculateReferralTransaction({
    originalPrice: originalPrice.value,
    discountRate: discountPct.value / 100,
    commissionRate: commissionPct.value / 100,
    acessibilizeShareRate: 1.0,
    monthlyTransactions: monthlyTransactions.value,
  }),
)

function resetToReference() {
  originalPrice.value = B2B2C_ASSUMPTIONS.referenceOriginalPrice
  discountPct.value = 15
  commissionPct.value = 10
  monthlyTransactions.value = 5000
}

const savingsWidthPct = computed(() =>
  calc.value.originalPrice > 0
    ? Math.min(100, (calc.value.customerSavings / calc.value.originalPrice) * 100)
    : 0,
)
const netPaidWidthPct = computed(() => Math.max(0, 100 - savingsWidthPct.value))
</script>

<template>
  <div class="referral-root">
    <!-- Painel esquerdo: Controles interativos -->
    <div class="controls-panel ed-panel">
      <div class="panel-head">
        <div>
          <div class="panel-kicker">Simulador Unitário da Transação</div>
          <h3 class="panel-title">Parâmetros da indicação com desconto</h3>
        </div>
        <button
          type="button"
          class="reset-btn"
          :disabled="isReferenceState"
          @click="resetToReference"
        >
          Restaurar referência (R$ 120)
        </button>
      </div>

      <div class="sliders-list">
        <label class="slider-field">
          <div class="field-row">
            <span class="field-label">Preço original do serviço no parceiro</span>
            <span class="field-val mono-num">{{ formatBRL(calc.originalPrice, 2) }}</span>
          </div>
          <input
            v-model.number="originalPrice"
            type="range"
            min="40"
            max="350"
            step="0.01"
            class="ed-range"
            aria-label="Preço original do serviço em reais"
          />
        </label>

        <label class="slider-field">
          <div class="field-row">
            <span class="field-label">Desconto ao assinante Plus (0% a 15%)</span>
            <span class="field-val mono-num">{{ formatPercentPT(discountPct, 0) }}</span>
          </div>
          <input
            v-model.number="discountPct"
            type="range"
            min="0"
            max="15"
            step="1"
            class="ed-range"
            aria-label="Percentual de desconto ao assinante Plus"
          />
        </label>

        <label class="slider-field">
          <div class="field-row">
            <span class="field-label">Comissão contratual sobre ticket líquido (2% a 15%)</span>
            <span class="field-val mono-num">{{ formatPercentPT(commissionPct, 1) }}</span>
          </div>
          <input
            v-model.number="commissionPct"
            type="range"
            min="2"
            max="15"
            step="0.5"
            class="ed-range"
            aria-label="Taxa percentual de comissão de indicação"
          />
        </label>

        <label class="slider-field">
          <div class="field-row">
            <span class="field-label">Volume mensal de indicações conciliadas</span>
            <span class="field-val mono-num">{{ formatIntegerPT(monthlyTransactions) }}</span>
          </div>
          <input
            v-model.number="monthlyTransactions"
            type="range"
            min="100"
            max="15000"
            step="100"
            class="ed-range"
            aria-label="Número mensal de transações elegíveis conciliadas"
          />
        </label>

        <div class="premise-banner">
          <span>Participação contratual do Acessibilize na comissão:</span>
          <strong class="mono-num">100% integral</strong>
        </div>
      </div>

      <div class="batch-summary">
        <div class="batch-item">
          <span class="batch-label">Economia gerada aos clientes / mês</span>
          <strong class="batch-num mono-num">{{
            formatBRL(calc.monthlyCustomerSavingsTotal, 0)
          }}</strong>
        </div>
        <div class="batch-divider" />
        <div class="batch-item">
          <span class="batch-label">Receita de comissões Acessibilize / mês</span>
          <strong class="batch-num is-highlight mono-num">{{
            formatBRL(calc.monthlyAcessibilizeCommissionRevenue, 0)
          }}</strong>
        </div>
      </div>
    </div>

    <!-- Painel direito: Dois cálculos independentes em formato Ledger / Waterfall -->
    <div class="ledger-panel ed-panel">
      <div class="ledger-header">
        <div>
          <div class="panel-kicker">Anatomia Contábil de 1 Indicação</div>
          <h3 class="panel-title">Dois cálculos independentes — sem duplicidade</h3>
        </div>
        <StatusBadge status="Hipótese financeira" />
      </div>

      <!-- Bloco A: Desconto do cliente -->
      <div class="calc-section">
        <div class="calc-badge-row">
          <span class="calc-step-tag">Cálculo 1 · Benefício ao Consumidor</span>
          <span class="calc-warn">Economia direta do cliente (não é receita)</span>
        </div>

        <div class="bar-track" aria-hidden="true">
          <div class="bar-net" :style="{ width: `${netPaidWidthPct}%` }">
            Pago ao parceiro: {{ formatBRL(calc.netPaidToPartner, 2) }}
          </div>
          <div
            v-if="calc.customerSavings > 0"
            class="bar-discount"
            :style="{ width: `${savingsWidthPct}%` }"
          >
            −{{ formatPercentPT(discountPct, 0) }}
          </div>
        </div>

        <div class="ledger-rows">
          <div class="ledger-line">
            <span>Preço de tabela aproximado no estabelecimento</span>
            <span class="mono-num">{{ formatBRL(calc.originalPrice, 2) }}</span>
          </div>
          <div class="ledger-line is-ochre">
            <span>(−) Economia do assinante Plus ({{ formatPercentPT(discountPct, 0) }})</span>
            <span class="mono-num">−{{ formatBRL(calc.customerSavings, 2) }}</span>
          </div>
          <div class="ledger-line is-total">
            <span>(=) Valor líquido pago pelo cliente ao parceiro</span>
            <span class="mono-num">{{ formatBRL(calc.netPaidToPartner, 2) }}</span>
          </div>
        </div>
      </div>

      <!-- Bloco B: Comissão integral para o Acessibilize -->
      <div class="calc-section is-commission">
        <div class="calc-badge-row">
          <span class="calc-step-tag is-green">Cálculo 2 · Comissão Integral (100% Acessibilize)</span>
          <span class="calc-sub">
            {{ formatPercentPT(commissionPct, 1) }} sobre o ticket líquido transacionado
          </span>
        </div>

        <div class="split-cards">
          <div class="split-card">
            <span class="split-label">Valor pago ao parceiro</span>
            <strong class="split-val mono-num">{{
              formatBRL(calc.netPaidToPartner, 2)
            }}</strong>
            <span class="split-meta">Base de cálculo da comissão</span>
          </div>

          <div class="split-card is-acessibilize">
            <span class="split-label">Receita Acessibilize (100%)</span>
            <strong class="split-val mono-num">{{
              formatBRL(calc.acessibilizeRevenuePerTx, 2)
            }}</strong>
            <span class="split-meta">
              100% da comissão de {{ formatPercentPT(commissionPct, 1) }}
            </span>
          </div>

          <div class="split-card is-partner-net">
            <span class="split-label">Líquido retido pelo parceiro</span>
            <strong class="split-val mono-num">{{
              formatBRL(calc.partnerNetRetainedBeforeOtherCosts, 2)
            }}</strong>
            <span class="split-meta">Receita líquida da venda atribuída</span>
          </div>
        </div>
      </div>

      <p class="contract-footnote">
        Retorno para o assinante Plus (R$ 29,90/mês): com economia média de
        <strong class="mono-num">{{ formatBRL(calc.customerSavings, 2) }}</strong> por visita, o
        usuário recupera a mensalidade a partir da 2ª experiência no mês.
      </p>
    </div>
  </div>
</template>

<style scoped>
.referral-root {
  display: grid;
  grid-template-columns: 0.94fr 1.16fr;
  gap: 16px;
  flex: 1;
  min-height: 0;
}

.controls-panel,
.ledger-panel {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.panel-head,
.ledger-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
}

.panel-kicker {
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--accent-green);
}

.panel-title {
  font-size: 18px !important;
  font-weight: 800 !important;
  margin: 2px 0 0 0 !important;
  color: var(--ink-primary);
}

.reset-btn {
  font-size: 12px;
  font-weight: 700;
  padding: 6px 10px;
  border-radius: 3px;
  border: 1px solid var(--border-strong);
  background-color: var(--bg-subtle);
  color: var(--ink-primary);
  cursor: pointer;
  white-space: nowrap;
}

.reset-btn:disabled {
  opacity: 0.5;
  cursor: default;
}

.sliders-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.slider-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.field-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
}

.field-label {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink-primary);
}

.field-val {
  font-size: 14px;
  font-weight: 700;
  color: var(--accent-green-strong);
}

.premise-banner {
  margin-top: 4px;
  padding: 8px 11px;
  background-color: #e6f1ec;
  border: 1px solid #b4d4c6;
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: var(--ink-primary);
}

.premise-banner strong {
  color: var(--accent-green-strong);
  font-weight: 800;
}

.batch-summary {
  margin-top: 8px;
  padding: 10px 12px;
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-line);
  border-radius: 4px;
  display: grid;
  grid-template-columns: 1fr 1px 1fr;
  gap: 12px;
  align-items: center;
}

.batch-divider {
  height: 32px;
  background-color: var(--border-line);
}

.batch-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.batch-label {
  font-size: 12px;
  color: var(--ink-secondary);
}

.batch-num {
  font-size: 18px;
  font-weight: 800;
  color: var(--ink-primary);
}

.batch-num.is-highlight {
  color: var(--accent-green-strong);
}

.calc-section {
  border: 1px solid var(--border-line);
  background-color: #fafaf6;
  border-radius: 4px;
  padding: 11px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.calc-section.is-commission {
  background-color: #f1f6f3;
  border-color: #b7d2c6;
}

.calc-badge-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.calc-step-tag {
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--accent-ochre-strong);
}

.calc-step-tag.is-green {
  color: var(--accent-green-strong);
}

.calc-warn {
  font-size: 12px;
  font-weight: 700;
  color: var(--accent-ochre-strong);
  background-color: var(--accent-ochre-tint);
  padding: 3px 8px;
  border-radius: 3px;
}

.calc-sub {
  font-size: 12px;
  color: var(--ink-secondary);
}

.bar-track {
  height: 28px;
  width: 100%;
  display: flex;
  border-radius: 3px;
  overflow: hidden;
  border: 1px solid var(--border-strong);
  font-size: 12px;
  font-weight: 700;
}

.bar-net {
  background-color: #214e44;
  color: #f7f7f2;
  display: flex;
  align-items: center;
  padding: 0 10px;
  white-space: nowrap;
  overflow: hidden;
}

.bar-discount {
  background-color: #ebd6bc;
  color: #6b4316;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

.ledger-rows {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ledger-line {
  display: flex;
  justify-content: space-between;
  font-size: 13.5px;
  color: var(--ink-secondary);
}

.ledger-line.is-ochre {
  color: var(--accent-ochre-strong);
  font-weight: 600;
}

.ledger-line.is-total {
  padding-top: 4px;
  border-top: 1px solid var(--border-line);
  font-weight: 800;
  color: var(--ink-primary);
}

.split-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.split-card {
  background-color: #ffffff;
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 10px 11px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.split-card.is-acessibilize {
  background-color: var(--bg-petrol);
  border-color: var(--bg-petrol);
  color: #f7f7f2;
}

.split-card.is-partner-net {
  background-color: #f8faf8;
  border-color: #b8c9c0;
}

.split-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--ink-secondary);
}

.split-card.is-acessibilize .split-label {
  color: #9fd8c0;
}

.split-val {
  font-size: 22px;
  font-weight: 800;
  color: var(--ink-primary);
}

.split-card.is-acessibilize .split-val {
  color: #ffffff;
}

.split-meta {
  font-size: 11.5px;
  line-height: 1.25;
  color: var(--ink-secondary);
}

.split-card.is-acessibilize .split-meta {
  color: #cde2d9;
}

.contract-footnote {
  font-size: 12.5px !important;
  line-height: 1.35 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}
</style>
