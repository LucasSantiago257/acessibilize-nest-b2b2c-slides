<script setup lang="ts">
import { CANVAS_THREE_QUESTIONS } from '../data/canvas'
import StatusBadge from './StatusBadge.vue'
</script>

<template>
  <div class="synthesis-root">
    <div class="questions-grid">
      <article
        v-for="q in CANVAS_THREE_QUESTIONS"
        :key="q.number"
        class="q-column ed-panel"
      >
        <div class="q-head">
          <span class="q-num mono-num">{{ q.number }}</span>
          <span class="q-tag">{{ q.tag }}</span>
        </div>

        <h3 class="q-title">{{ q.question }}</h3>
        <p class="q-summary">{{ q.summary }}</p>

        <div class="q-cards">
          <div v-for="sub in q.items" :key="sub.label" class="q-subcard">
            <strong class="sub-label">{{ sub.label }}</strong>
            <p class="sub-text">{{ sub.text }}</p>
          </div>
        </div>
      </article>
    </div>

    <!-- Síntese horizontal do Impacto 4D + ressalva prospectiva -->
    <div class="impact-strip ed-panel-subtle">
      <div class="strip-head">
        <span class="strip-title">Leitura Integrada · Impacto 4D (UC NEST)</span>
        <StatusBadge status="Piloto proposto" />
      </div>
      <div class="dims-row">
        <div class="dim-box">
          <strong>1. Social:</strong> autonomia informacional para PcD física, visual e auditiva.
        </div>
        <div class="dim-box">
          <strong>2. Cultural:</strong> fruição de museus, parques, gastronomia e turismo.
        </div>
        <div class="dim-box">
          <strong>3. Econômico:</strong> demanda qualificada B2B e autossustentação projetada.
        </div>
        <div class="dim-box is-env">
          <strong>4. Ambiental:</strong> possível redução de deslocamentos frustrados
          <em>(hipótese indireta, sem impacto comprovado)</em>.
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.synthesis-root {
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
  min-height: 0;
}

.questions-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  flex: 1;
}

.q-column {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.q-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.q-num {
  font-size: 14px;
  font-weight: 800;
  color: var(--accent-green);
}

.q-tag {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background-color: var(--bg-subtle);
  padding: 3px 8px;
  border-radius: 3px;
  color: var(--ink-secondary);
}

.q-title {
  font-size: 21px !important;
  font-weight: 800 !important;
  line-height: 1.2 !important;
  margin: 0 !important;
  color: var(--ink-primary);
}

.q-summary {
  font-size: 14px !important;
  line-height: 1.38 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}

.q-cards {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.q-subcard {
  background-color: #fafaf6;
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 10px 12px;
}

.sub-label {
  display: block;
  font-size: 13px;
  font-weight: 800;
  color: var(--ink-primary);
  margin-bottom: 3px;
}

.sub-text {
  font-size: 13px !important;
  line-height: 1.36 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}

.impact-strip {
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.strip-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.strip-title {
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-primary);
}

.dims-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.dim-box {
  font-size: 13px;
  line-height: 1.35;
  color: var(--ink-secondary);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-line);
  padding: 8px 10px;
  border-radius: 3px;
}

.dim-box strong {
  color: var(--ink-primary);
}

.dim-box.is-env {
  border-color: #d9c09f;
  background-color: #faf5ed;
}
</style>
