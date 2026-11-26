<script setup lang="ts">
import { computed, ref } from 'vue'
import { SWOT_QUADRANTS, type SwotQuadrant } from '../data/swot'

const activeId = ref<SwotQuadrant['id']>('forcas')

const activeQuadrant = computed(
  () => SWOT_QUADRANTS.find((q) => q.id === activeId.value) ?? SWOT_QUADRANTS[0],
)

function selectQuadrant(id: SwotQuadrant['id']) {
  activeId.value = id
}
</script>

<template>
  <div class="swot-layout">
    <!-- Matriz 2x2 com eixos Interno/Externo e Favorável/Risco explícitos -->
    <div class="matrix-side">
      <div class="axis-columns-head" aria-hidden="true">
        <div class="axis-col-tag is-positive">Fatores Favoráveis à Tese</div>
        <div class="axis-col-tag is-caution">Limitações e Riscos Críticos</div>
      </div>

      <div class="matrix-grid" role="tablist" aria-label="Quadrantes da Matriz SWOT FOFA">
        <button
          v-for="quad in SWOT_QUADRANTS"
          :key="quad.id"
          type="button"
          role="tab"
          class="quad-card"
          :class="[`quad-${quad.id}`, { 'is-active': quad.id === activeId }]"
          :aria-selected="quad.id === activeId"
          :aria-label="`${quad.title} (${quad.origin})`"
          @click="selectQuadrant(quad.id)"
        >
          <div class="quad-header">
            <span class="quad-origin">{{ quad.origin }}</span>
            <span class="quad-badge mono-num">{{ quad.code }} · {{ quad.title }}</span>
          </div>
          <ul class="quad-synthesis">
            <li v-for="item in quad.synthesis" :key="item">
              {{ item }}
            </li>
          </ul>
        </button>
      </div>
    </div>

    <!-- Painel lateral de aprofundamento do quadrante selecionado -->
    <aside class="swot-detail ed-panel" role="tabpanel" aria-live="polite">
      <div class="detail-head">
        <div class="detail-tags">
          <span class="tag-origin">{{ activeQuadrant.origin }}</span>
          <span
            class="tag-valence"
            :class="{
              'is-pos': activeQuadrant.valence === 'Fator Favorável',
              'is-neg': activeQuadrant.valence !== 'Fator Favorável',
            }"
          >
            {{ activeQuadrant.valence }}
          </span>
        </div>
        <h3 class="detail-title">
          {{ activeQuadrant.title }}
          <span class="detail-code mono-num">({{ activeQuadrant.code }})</span>
        </h3>
        <p class="detail-hint">
          Selecione qualquer quadrante ao lado (clique ou Tab) para inspecionar os 4 pontos
          analíticos completos.
        </p>
      </div>

      <div class="points-stack">
        <div
          v-for="(pt, idx) in activeQuadrant.fullPoints"
          :key="pt.headline"
          class="point-item"
        >
          <div class="point-head">
            <span class="point-num mono-num">0{{ idx + 1 }}</span>
            <strong class="point-title">{{ pt.headline }}</strong>
          </div>
          <p class="point-desc">{{ pt.detail }}</p>
        </div>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.swot-layout {
  display: grid;
  grid-template-columns: 1.28fr 0.92fr;
  gap: 16px;
  flex: 1;
  min-height: 0;
}

.matrix-side {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
}

.axis-columns-head {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.axis-col-tag {
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 5px 10px;
  border-radius: 3px;
  text-align: center;
}

.axis-col-tag.is-positive {
  background-color: #e3efe9;
  color: var(--accent-green-strong);
}

.axis-col-tag.is-caution {
  background-color: #f4ebe0;
  color: var(--accent-ochre-strong);
}

.matrix-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 10px;
  flex: 1;
  min-height: 0;
}

.quad-card {
  text-align: left;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 13px 15px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: var(--ink-primary);
  transition: border-color 150ms ease, background-color 150ms ease;
}

.quad-card:hover {
  border-color: var(--accent-green);
}

.quad-forcas,
.quad-oportunidades {
  border-top: 3px solid var(--accent-green);
}

.quad-fraquezas,
.quad-ameacas {
  border-top: 3px solid var(--accent-ochre);
}

.quad-card.is-active {
  background-color: var(--bg-petrol);
  border-color: var(--bg-petrol);
  color: #f7f7f2;
}

.quad-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.quad-origin {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-secondary);
}

.quad-card.is-active .quad-origin {
  color: #9ec4b6;
}

.quad-badge {
  font-size: 14px;
  font-weight: 800;
  color: var(--ink-primary);
}

.quad-card.is-active .quad-badge {
  color: #ffffff;
}

.quad-synthesis {
  margin: 0 !important;
  padding-left: 16px !important;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.quad-synthesis li {
  font-size: 13.5px !important;
  line-height: 1.35 !important;
  color: var(--ink-secondary);
}

.quad-card.is-active .quad-synthesis li {
  color: #dbe8e2;
}

.swot-detail {
  padding: 15px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  justify-content: space-between;
}

.detail-tags {
  display: flex;
  gap: 8px;
  margin-bottom: 4px;
}

.tag-origin,
.tag-valence {
  font-size: 11.5px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 3px;
}

.tag-origin {
  background-color: var(--bg-subtle);
  color: var(--ink-primary);
}

.tag-valence.is-pos {
  background-color: var(--accent-green-tint);
  color: var(--accent-green-strong);
}

.tag-valence.is-neg {
  background-color: var(--accent-ochre-tint);
  color: var(--accent-ochre-strong);
}

.detail-title {
  font-size: 21px !important;
  font-weight: 800 !important;
  margin: 0 0 3px 0 !important;
  color: var(--ink-primary);
}

.detail-code {
  color: var(--accent-green);
  font-size: 17px;
}

.detail-hint {
  font-size: 12.5px !important;
  line-height: 1.32 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}

.points-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.point-item {
  background-color: #fafaf6;
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 8px 11px;
}

.point-head {
  display: flex;
  align-items: baseline;
  gap: 7px;
  margin-bottom: 2px;
}

.point-num {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--accent-green);
}

.point-title {
  font-size: 13.5px;
  font-weight: 800;
  color: var(--ink-primary);
}

.point-desc {
  font-size: 12.5px !important;
  line-height: 1.34 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}
</style>
