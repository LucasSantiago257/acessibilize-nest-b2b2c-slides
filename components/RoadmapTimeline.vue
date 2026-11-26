<script setup lang="ts">
import { ACTION_PLAN_5W2H, TIMELINE_COLUMNS } from '../data/roadmap'
import StatusBadge from './StatusBadge.vue'
</script>

<template>
  <div class="roadmap-root">
    <!-- Grade Gantt 2026 T4 a 2029 S2 -->
    <div class="gantt-card ed-panel" role="region" aria-label="Cronograma 2026 a 2029 das 7 iniciativas 5W2H">
      <div class="gantt-header">
        <div class="col-initiative-head">Iniciativa &amp; Dependência</div>
        <div class="cols-quarters">
          <span
            v-for="col in TIMELINE_COLUMNS"
            :key="col"
            class="quarter-label mono-num"
          >
            {{ col }}
          </span>
        </div>
      </div>

      <div class="gantt-rows">
        <div
          v-for="item in ACTION_PLAN_5W2H"
          :key="item.id"
          class="gantt-row"
        >
          <div class="initiative-meta">
            <div class="init-top">
              <span class="init-num mono-num">0{{ item.order }}</span>
              <strong class="init-name">{{ item.what }}</strong>
              <span
                class="stage-chip"
                :class="{
                  'is-pilot': item.stage === 'Piloto',
                  'is-ops': item.stage === 'Operação',
                  'is-exp': item.stage === 'Expansão',
                }"
              >
                {{ item.stage }}
              </span>
            </div>
            <span class="init-dep">{{ item.dependencyLabel }}</span>
          </div>

          <div class="quarters-track">
            <div
              class="gantt-bar"
              :class="{
                'bar-pilot': item.stage === 'Piloto',
                'bar-ops': item.stage === 'Operação',
                'bar-exp': item.stage === 'Expansão',
              }"
              :style="{
                gridColumn: `${item.startQuarterIndex + 1} / span ${item.spanColumns}`,
              }"
            >
              <span class="bar-when">{{ item.when }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Rodapé de dependências críticas + Estrutura de equipe projetada -->
    <div class="bottom-strip">
      <div class="dep-chain ed-panel-subtle">
        <span class="strip-kicker">Sequência obrigatória de desbloqueio</span>
        <div class="chain-steps">
          <span>1. Validar com PcD</span>
          <span class="chain-arrow">→</span>
          <span>2. Piloto B2B2C &amp; Cupons</span>
          <span class="chain-arrow">→</span>
          <span>3. Moderação &amp; Conciliação</span>
          <span class="chain-arrow">→</span>
          <span>4. Nordeste (2028) e Sudeste (2029)</span>
        </div>
      </div>

      <div class="team-box ed-panel">
        <div class="team-top">
          <span class="strip-kicker">Estrutura Operacional Projetada</span>
          <StatusBadge status="Hipótese financeira" />
        </div>
        <div class="team-detail">
          <strong class="mono-num">10 colaboradores futuros:</strong> 6 em engenharia
          (arquitetura, dev, QA/DevOps) + 4 moderadores dedicados. Parcerias iniciais conduzidas
          pelos fundadores.
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.roadmap-root {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  min-height: 0;
}

.gantt-card {
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.gantt-header {
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 14px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border-line);
  align-items: center;
}

.col-initiative-head {
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-secondary);
}

.cols-quarters {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 4px;
  text-align: center;
}

.quarter-label {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ink-secondary);
  background-color: var(--bg-subtle);
  padding: 4px 2px;
  border-radius: 3px;
}

.gantt-rows {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
  gap: 6px;
}

.gantt-row {
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 14px;
  align-items: center;
  padding: 5px 0;
  border-bottom: 1px dashed #e2e8e4;
}

.gantt-row:last-child {
  border-bottom: none;
}

.initiative-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.init-top {
  display: flex;
  align-items: center;
  gap: 7px;
}

.init-num {
  font-size: 12px;
  font-weight: 700;
  color: var(--accent-green);
}

.init-name {
  font-size: 14px;
  font-weight: 800;
  color: var(--ink-primary);
}

.stage-chip {
  margin-left: auto;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 3px;
}

.stage-chip.is-pilot {
  background-color: var(--accent-ochre-tint);
  color: var(--accent-ochre-strong);
}

.stage-chip.is-ops {
  background-color: var(--accent-green-tint);
  color: var(--accent-green-strong);
}

.stage-chip.is-exp {
  background-color: #dfe8e4;
  color: var(--ink-primary);
}

.init-dep {
  font-size: 12px;
  color: var(--ink-secondary);
  padding-left: 23px;
}

.quarters-track {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 4px;
  align-items: center;
  background-image: linear-gradient(to right, #eef2ef 1px, transparent 1px);
  background-size: 12.5% 100%;
  min-height: 30px;
}

.gantt-bar {
  height: 26px;
  border-radius: 3px;
  display: flex;
  align-items: center;
  padding: 0 10px;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
}

.bar-pilot {
  background-color: #ead5b9;
  color: #5e3b12;
  border: 1px solid #cfa97c;
}

.bar-ops {
  background-color: #2e8062;
  color: #ffffff;
}

.bar-exp {
  background-color: #102d28;
  color: #f7f7f2;
}

.bottom-strip {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 12px;
}

.dep-chain,
.team-box {
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
}

.strip-kicker {
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent-green-strong);
}

.chain-steps {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ink-primary);
}

.chain-arrow {
  color: var(--accent-ochre);
  font-weight: 800;
}

.team-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.team-detail {
  font-size: 13px;
  line-height: 1.35;
  color: var(--ink-secondary);
}

.team-detail strong {
  color: var(--ink-primary);
}
</style>
