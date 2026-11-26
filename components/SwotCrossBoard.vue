<script setup lang="ts">
import { SWOT_CROSS_STRATEGIES } from '../data/swot'
import StatusBadge from './StatusBadge.vue'
</script>

<template>
  <div class="cross-board">
    <!-- Cabeçalho da matriz de priorização -->
    <div class="board-legend">
      <span class="legend-note">
        Quadro de conversão estratégica: cada cruzamento da SWOT define uma trava operacional antes
        da expansão nacional.
      </span>
      <StatusBadge status="Piloto proposto" />
    </div>

    <!-- Grade de 4 decisões estratégicas com horizonte, prioridade e entregável -->
    <div class="strategies-grid">
      <article
        v-for="item in SWOT_CROSS_STRATEGIES"
        :key="item.code"
        class="strat-card ed-panel"
        :class="`strat-${item.code.toLowerCase()}`"
      >
        <div class="strat-top">
          <div class="code-group">
            <span class="strat-code mono-num">{{ item.code }}</span>
            <span class="strat-pair">{{ item.pairLabel }}</span>
          </div>
          <span
            class="prio-tag"
            :class="{
              'is-imm': item.priority === 'Imediata',
              'is-str': item.priority === 'Estruturante',
              'is-pre': item.priority === 'Pré-escala',
            }"
          >
            Prioridade {{ item.priority }}
          </span>
        </div>

        <h3 class="strat-title">{{ item.title }}</h3>
        <p class="strat-decision">{{ item.strategicDecision }}</p>

        <div class="strat-footer">
          <div class="deliverable-box">
            <span class="meta-label">Consequência prática no produto/operação</span>
            <strong class="meta-val">{{ item.concreteDeliverable }}</strong>
          </div>
          <div class="window-box">
            <span class="meta-label">Janela-alvo</span>
            <strong class="meta-val mono-num">{{ item.window }}</strong>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.cross-board {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  min-height: 0;
}

.board-legend {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.legend-note {
  font-size: 14px;
  color: var(--ink-secondary);
  font-weight: 600;
}

.strategies-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 14px;
  flex: 1;
}

.strat-card {
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}

.strat-fo,
.strat-do {
  border-left: 4px solid var(--accent-green);
}

.strat-fa,
.strat-da {
  border-left: 4px solid var(--accent-ochre);
}

.strat-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.code-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.strat-code {
  background-color: var(--bg-petrol);
  color: #f7f7f2;
  font-size: 13px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 3px;
}

.strat-pair {
  font-size: 12px;
  font-weight: 700;
  color: var(--ink-secondary);
}

.prio-tag {
  font-size: 11.5px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 3px;
}

.prio-tag.is-imm {
  background-color: var(--accent-green-tint);
  color: var(--accent-green-strong);
}

.prio-tag.is-str {
  background-color: #e4ece9;
  color: var(--ink-primary);
}

.prio-tag.is-pre {
  background-color: var(--accent-ochre-tint);
  color: var(--accent-ochre-strong);
}

.strat-title {
  font-size: 19px !important;
  font-weight: 800 !important;
  line-height: 1.22 !important;
  margin: 0 !important;
  color: var(--ink-primary);
}

.strat-decision {
  font-size: 14px !important;
  line-height: 1.4 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}

.strat-footer {
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--border-line);
}

.meta-label {
  display: block;
  font-size: 10.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--ink-secondary);
  margin-bottom: 2px;
}

.meta-val {
  font-size: 13px;
  font-weight: 700;
  color: var(--ink-primary);
}
</style>
