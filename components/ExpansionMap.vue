<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  EXPANSION_CITIES,
  EXPANSION_PHASES,
  type ExpansionPhase,
} from '../data/roadmap'
import StatusBadge from './StatusBadge.vue'

const activePhaseId = ref<ExpansionPhase['id']>('fase-0')

const activePhase = computed(
  () => EXPANSION_PHASES.find((p) => p.id === activePhaseId.value) ?? EXPANSION_PHASES[0],
)

function selectPhase(id: ExpansionPhase['id']) {
  activePhaseId.value = id
}
</script>

<template>
  <div class="expansion-layout">
    <!-- Mapa esquemático estilizado do Brasil com pinos interativos nas 6 capitais -->
    <div class="map-card ed-panel">
      <div class="map-head">
        <span class="map-kicker">Representação Esquemática · 6 Capitais</span>
        <div class="map-legend">
          <span class="leg-item"><i class="dot dot-f0" /> Fase 0: Origem</span>
          <span class="leg-item"><i class="dot dot-f1" /> Fase 1: 2028</span>
          <span class="leg-item"><i class="dot dot-f2" /> Fase 2: 2029</span>
        </div>
      </div>

      <svg
        viewBox="0 0 500 440"
        class="brazil-svg"
        role="img"
        aria-label="Mapa esquemático do Brasil destacando Salvador, Fortaleza, Recife, Belo Horizonte, Rio de Janeiro e São Paulo"
      >
        <!-- Silhueta geométrica editorial do território brasileiro -->
        <path
          d="M172,56 L248,46 L305,78 L368,118 L416,162 L404,218 L378,268 L368,328 L314,368 L272,418 L234,398 L242,352 L198,314 L166,262 L108,224 L76,168 L114,108 Z"
          fill="#EFEFE8"
          stroke="#B5C5BC"
          stroke-width="2"
          stroke-linejoin="round"
        />

        <!-- Linhas de grade sutis de carta geográfica -->
        <line x1="60" y1="150" x2="440" y2="150" stroke="#DCE4DF" stroke-dasharray="3 4" />
        <line x1="60" y1="250" x2="440" y2="250" stroke="#DCE4DF" stroke-dasharray="3 4" />
        <line x1="60" y1="340" x2="440" y2="340" stroke="#DCE4DF" stroke-dasharray="3 4" />

        <!-- Rotas esquemáticas Salvador -> Nordeste (Fase 1) -->
        <path
          d="M372,222 Q355,180 358,138"
          fill="none"
          :stroke="activePhaseId === 'fase-1' ? '#C68D4F' : '#9EB3A8'"
          :stroke-width="activePhaseId === 'fase-1' ? 2.8 : 1.8"
          stroke-dasharray="5 4"
        />
        <path
          d="M372,222 Q392,202 398,176"
          fill="none"
          :stroke="activePhaseId === 'fase-1' ? '#C68D4F' : '#9EB3A8'"
          :stroke-width="activePhaseId === 'fase-1' ? 2.8 : 1.8"
          stroke-dasharray="5 4"
        />

        <!-- Rotas esquemáticas Nordeste/Salvador -> Sudeste (Fase 2) -->
        <path
          d="M372,222 Q348,264 332,298"
          fill="none"
          :stroke="activePhaseId === 'fase-2' ? '#102D28' : '#9EB3A8'"
          :stroke-width="activePhaseId === 'fase-2' ? 2.8 : 1.8"
          stroke-dasharray="5 4"
        />
        <path
          d="M332,298 L354,332 M332,298 L308,344"
          fill="none"
          :stroke="activePhaseId === 'fase-2' ? '#102D28' : '#9EB3A8'"
          :stroke-width="activePhaseId === 'fase-2' ? 2.6 : 1.6"
          stroke-dasharray="4 4"
        />

        <!-- Pinos clicáveis das 6 capitais -->
        <g
          v-for="city in EXPANSION_CITIES"
          :key="city.name"
          class="city-node"
          tabindex="0"
          role="button"
          :aria-label="`${city.name} (${city.uf}) — ${city.currentStatusLabel}`"
          @click="selectPhase(city.phaseId)"
          @keydown.enter.prevent="selectPhase(city.phaseId)"
          @keydown.space.prevent="selectPhase(city.phaseId)"
        >
          <circle
            v-if="city.phaseId === activePhaseId"
            :cx="city.svgX"
            :cy="city.svgY"
            r="14"
            :fill="
              city.phaseId === 'fase-0'
                ? 'rgba(46, 128, 98, 0.20)'
                : city.phaseId === 'fase-1'
                  ? 'rgba(198, 141, 79, 0.24)'
                  : 'rgba(16, 45, 40, 0.18)'
            "
          />
          <circle
            :cx="city.svgX"
            :cy="city.svgY"
            :r="city.phaseId === activePhaseId ? 7.5 : 6"
            :fill="
              city.phaseId === 'fase-0'
                ? '#2E8062'
                : city.phaseId === 'fase-1'
                  ? '#C68D4F'
                  : '#102D28'
            "
            stroke="#FFFFFF"
            stroke-width="2"
          />
          <text
            :x="city.svgX + city.labelOffsetX"
            :y="city.svgY + city.labelOffsetY"
            :text-anchor="city.labelOffsetX < 0 ? 'end' : 'start'"
            class="city-label"
            :class="{ 'is-selected': city.phaseId === activePhaseId }"
          >
            {{ city.name }} ({{ city.uf }})
          </text>
        </g>
      </svg>

      <div class="map-caption">
        Mapa esquemático ilustrativo. Hoje a base carregada restringe-se exclusivamente a Salvador
        (761 locais reais do OpenStreetMap).
      </div>
    </div>

    <!-- Seletor de Fases e Detalhamento Estratégico -->
    <div class="phase-panel">
      <div class="phase-tabs" role="tablist" aria-label="Fases da estratégia de expansão">
        <button
          v-for="phase in EXPANSION_PHASES"
          :key="phase.id"
          type="button"
          role="tab"
          class="phase-tab"
          :class="{ 'is-active': phase.id === activePhaseId }"
          :aria-selected="phase.id === activePhaseId"
          @click="selectPhase(phase.id)"
        >
          <span class="p-window mono-num">{{ phase.window }}</span>
          <span class="p-badge">{{ phase.badge }}</span>
        </button>
      </div>

      <div class="phase-detail ed-panel" role="tabpanel" aria-live="polite">
        <div class="p-detail-head">
          <div>
            <div class="p-cities">{{ activePhase.cities.join(' · ') }}</div>
            <h3 class="p-title">{{ activePhase.title }}</h3>
          </div>
          <StatusBadge :status="activePhase.statusTag" />
        </div>

        <div class="p-section">
          <span class="p-label">Objetivo estratégico da janela</span>
          <p class="p-text">{{ activePhase.strategicGoal }}</p>
        </div>

        <div class="p-section">
          <span class="p-label">Escopo operacional</span>
          <p class="p-text">{{ activePhase.operationalScope }}</p>
        </div>

        <div class="p-section">
          <span class="p-label">Métricas condicionantes para avançar</span>
          <ul class="p-metrics">
            <li v-for="m in activePhase.validationMetrics" :key="m">{{ m }}</li>
          </ul>
        </div>

        <div class="p-integrity">
          <strong>Distinção obrigatória:</strong> {{ activePhase.integrityNote }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.expansion-layout {
  display: grid;
  grid-template-columns: 0.92fr 1.08fr;
  gap: 16px;
  flex: 1;
  min-height: 0;
}

.map-card {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.map-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.map-kicker {
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-secondary);
}

.map-legend {
  display: flex;
  gap: 10px;
  font-size: 12px;
  font-weight: 700;
  color: var(--ink-primary);
}

.leg-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  display: inline-block;
}
.dot-f0 {
  background-color: #2e8062;
}
.dot-f1 {
  background-color: #c68d4f;
}
.dot-f2 {
  background-color: #102d28;
}

.brazil-svg {
  width: 100%;
  max-height: 390px;
  flex: 1;
}

.city-node {
  cursor: pointer;
}

.city-label {
  font-family: var(--font-sans);
  font-size: 12.5px;
  font-weight: 700;
  fill: #445b52;
}

.city-label.is-selected {
  font-size: 13.5px;
  font-weight: 800;
  fill: #102d28;
}

.map-caption {
  font-size: 12px;
  color: var(--ink-secondary);
  border-top: 1px solid var(--border-line);
  padding-top: 7px;
}

.phase-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
}

.phase-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.phase-tab {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 9px 11px;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  color: var(--ink-primary);
}

.phase-tab.is-active {
  background-color: var(--bg-petrol);
  border-color: var(--bg-petrol);
  color: #f7f7f2;
}

.p-window {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--accent-green);
}

.phase-tab.is-active .p-window {
  color: #8fd4b8;
}

.p-badge {
  font-size: 13px;
  font-weight: 800;
  line-height: 1.2;
}

.phase-detail {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  flex: 1;
}

.p-detail-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border-line);
}

.p-cities {
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent-green);
}

.p-title {
  font-size: 21px !important;
  font-weight: 800 !important;
  margin: 2px 0 0 0 !important;
  color: var(--ink-primary);
}

.p-section {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.p-label {
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-secondary);
}

.p-text {
  font-size: 14px !important;
  line-height: 1.38 !important;
  color: var(--ink-primary) !important;
  margin: 0 !important;
}

.p-metrics {
  margin: 0 !important;
  padding-left: 18px !important;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.p-metrics li {
  font-size: 13.5px !important;
  line-height: 1.35 !important;
  color: var(--ink-primary);
}

.p-integrity {
  background-color: var(--bg-subtle);
  border-left: 3px solid var(--accent-ochre);
  padding: 8px 11px;
  font-size: 12.5px;
  line-height: 1.34;
  color: var(--ink-secondary);
}

.p-integrity strong {
  color: var(--ink-primary);
}
</style>
