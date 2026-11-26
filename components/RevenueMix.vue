<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  OPEX_RECONCILIATION_REFERENCE,
  SCENARIOS_2029,
  computeScenarioMetrics,
  formatBRL,
  formatPercentPT,
  getScenarioRevenueStreams,
  type RevenueStreamItem,
} from '../data/finance'
import StatusBadge from './StatusBadge.vue'

// Cenário Moderado adotado como Base de Referência
const streams = getScenarioRevenueStreams('moderado')
const moderateMetrics = computeScenarioMetrics(SCENARIOS_2029.moderado)

const selectedStreamId = ref<RevenueStreamItem['id']>('plus')
const activeStream = computed(
  () => streams.find((s) => s.id === selectedStreamId.value) ?? streams[0],
)
</script>

<template>
  <div class="revmix-root">
    <!-- Composição das 4 fontes de receita no Cenário Moderado (Base de Referência) -->
    <div class="mix-panel ed-panel">
      <div class="mix-header">
        <div>
          <span class="mix-kicker">Base de Referência (Cenário Moderado · 2029) · 6 Capitais</span>
          <h3 class="mix-title">
            Composição de {{ formatBRL(moderateMetrics.monthlyTotalRevenue) }}/mês →
            <span class="mono-num">{{ formatBRL(moderateMetrics.annualizedRevenue) }}/ano</span>
          </h3>
        </div>
        <StatusBadge status="Hipótese financeira" />
      </div>

      <div class="bars-list" role="tablist" aria-label="Fontes de receita da Base Moderada 2029">
        <button
          v-for="item in streams"
          :key="item.id"
          type="button"
          role="tab"
          class="stream-row"
          :class="{ 'is-selected': item.id === selectedStreamId }"
          :aria-selected="item.id === selectedStreamId"
          @click="selectedStreamId = item.id"
        >
          <div class="stream-top">
            <div class="stream-title-group">
              <span class="stream-cat">{{ item.categoryTag }}</span>
              <strong class="stream-name">{{ item.name }}</strong>
            </div>
            <div class="stream-values mono-num">
              <span class="val-monthly">{{ formatBRL(item.monthlyAmount) }}/mês</span>
              <span class="val-share">({{ formatPercentPT(item.sharePct, 1) }})</span>
            </div>
          </div>

          <div class="bar-bg" aria-hidden="true">
            <div
              class="bar-fill"
              :class="`fill-${item.id}`"
              :style="{ width: `${Math.max(item.sharePct, 4)}%` }"
            />
          </div>

          <div class="stream-formula">
            <span>{{ item.formulaLabel }}</span>
            <span class="mono-num">Anualizado: {{ formatBRL(item.annualizedAmount) }}/ano</span>
          </div>
        </button>
      </div>

      <div class="stream-note">
        <strong>Detalhe ({{ activeStream.name }}):</strong> {{ activeStream.dependencyNote }}
      </div>
    </div>

    <!-- Coluna direita: Reconciliação auditável de OPEX e Resultado Operacional Ilustrativo -->
    <div class="opex-panel ed-panel">
      <div class="opex-top">
        <span class="mix-kicker">Reconciliação de Gastos · Base Moderada</span>
        <h3 class="mix-title">De R$ 6,139 mi à margem operacional de referência</h3>
      </div>

      <div class="waterfall-cards">
        <div class="wf-row is-rev">
          <div>
            <span class="wf-label">(+) Receita bruta anualizada (Base Moderada)</span>
            <span class="wf-sub mono-num"
              >{{ formatBRL(moderateMetrics.monthlyTotalRevenue) }}/mês × 12 meses</span
            >
          </div>
          <strong class="wf-num mono-num">{{
            formatBRL(moderateMetrics.annualizedRevenue)
          }}</strong>
        </div>

        <div class="wf-row is-opex">
          <div>
            <span class="wf-label">(−) Despesas operacionais anuais (OPEX Moderado)</span>
            <span class="wf-sub">Sem dupla contagem da folha de equipe</span>
          </div>
          <strong class="wf-num mono-num">−{{
            formatBRL(OPEX_RECONCILIATION_REFERENCE.totalAnnualOpex)
          }}</strong>
        </div>

        <div class="opex-breakdown">
          <div class="opex-subline">
            <span>• Equipe projetada (10 pessoas: 6 eng. + 4 mod.)</span>
            <span class="mono-num"
              >{{ formatBRL(OPEX_RECONCILIATION_REFERENCE.teamAnnualCost) }}/ano</span
            >
          </div>
          <div class="opex-subline">
            <span>• Cloud, CAC/marketing, B2B, suporte, LGPD e contingências</span>
            <span class="mono-num"
              >{{ formatBRL(OPEX_RECONCILIATION_REFERENCE.otherAnnualCosts) }}/ano</span
            >
          </div>
        </div>

        <div class="wf-row is-result">
          <div>
            <span class="wf-label">(=) Resultado operacional ilustrativo</span>
            <span class="wf-sub">
              Margem operacional de referência:
              <strong class="mono-num"
                >{{ formatPercentPT(moderateMetrics.operatingMarginPct, 2) }}</strong
              >
            </span>
          </div>
          <strong class="wf-num mono-num">{{
            formatBRL(moderateMetrics.annualOperatingResult)
          }}</strong>
        </div>
      </div>

      <div class="audit-warning">
        <strong>Integridade contábil:</strong> o valor integral das vendas nos parceiros (GMV) e o
        desconto dos clientes não entram na receita. No teto Agressivo, a receita anualizada atinge
        R$ 12,324 mi (resultado de R$ 10,176 mi/ano).
      </div>
    </div>
  </div>
</template>

<style scoped>
.revmix-root {
  display: grid;
  grid-template-columns: 1.24fr 0.96fr;
  gap: 16px;
  flex: 1;
  min-height: 0;
}

.mix-panel,
.opex-panel {
  padding: 15px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}

.mix-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.mix-kicker {
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent-green);
}

.mix-title {
  font-size: 19px !important;
  font-weight: 800 !important;
  margin: 2px 0 0 0 !important;
  color: var(--ink-primary);
}

.bars-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.stream-row {
  text-align: left;
  background-color: #fafaf6;
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 9px 12px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 5px;
  color: var(--ink-primary);
}

.stream-row.is-selected {
  border-color: var(--accent-green);
  background-color: #f0f6f3;
  box-shadow: inset 0 0 0 1px var(--accent-green);
}

.stream-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
}

.stream-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stream-cat {
  font-size: 10.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 2px 6px;
  border-radius: 3px;
  background-color: #e4ece8;
  color: var(--ink-primary);
}

.stream-name {
  font-size: 14px;
  font-weight: 800;
}

.stream-values {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.val-monthly {
  font-size: 14.5px;
  font-weight: 800;
  color: var(--ink-primary);
}

.val-share {
  font-size: 12px;
  font-weight: 700;
  color: var(--accent-green-strong);
}

.bar-bg {
  height: 10px;
  width: 100%;
  background-color: #e2e9e5;
  border-radius: 2px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 2px;
}

.fill-plus {
  background-color: #2e8062;
}
.fill-partnerListing {
  background-color: #102d28;
}
.fill-referrals {
  background-color: #c68d4f;
}
.fill-ads {
  background-color: #66887c;
}

.stream-formula {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--ink-secondary);
  gap: 8px;
}

.stream-note {
  background-color: var(--bg-subtle);
  border-left: 3px solid var(--accent-green);
  padding: 7px 10px;
  font-size: 12.5px;
  line-height: 1.34;
  color: var(--ink-secondary);
}

.stream-note strong {
  color: var(--ink-primary);
}

.waterfall-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.wf-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  border-radius: 4px;
  border: 1px solid var(--border-line);
  background-color: #fafaf6;
}

.wf-row.is-opex {
  background-color: #f8f1e7;
  border-color: #dec4a1;
}

.wf-row.is-result {
  background-color: var(--bg-petrol);
  border-color: var(--bg-petrol);
  color: #f7f7f2;
}

.wf-label {
  display: block;
  font-size: 13px;
  font-weight: 800;
}

.wf-sub {
  display: block;
  font-size: 11.5px;
  color: var(--ink-secondary);
}

.wf-row.is-result .wf-sub {
  color: #b7d7c9;
}

.wf-num {
  font-size: 18px;
  font-weight: 800;
}

.opex-breakdown {
  background-color: var(--bg-subtle);
  border: 1px dashed var(--border-strong);
  border-radius: 4px;
  padding: 8px 11px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.opex-subline {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--ink-secondary);
  gap: 8px;
}

.audit-warning {
  font-size: 12px;
  line-height: 1.35;
  color: var(--ink-secondary);
  background-color: #f4ebe0;
  border: 1px solid #dcc1a0;
  padding: 8px 11px;
  border-radius: 4px;
}

.audit-warning strong {
  color: var(--accent-ochre-strong);
}
</style>
