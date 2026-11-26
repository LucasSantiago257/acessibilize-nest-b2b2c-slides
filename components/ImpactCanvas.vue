<script setup lang="ts">
import { computed, ref } from 'vue'
import { IMPACT_CANVAS_BLOCKS, type CanvasBlock } from '../data/canvas'
import StatusBadge from './StatusBadge.vue'

const selectedId = ref<string>('proposito-da-missao')

const blockById = computed(() => {
  const map: Record<string, CanvasBlock> = {}
  for (const b of IMPACT_CANVAS_BLOCKS) {
    map[b.id] = b
  }
  return map
})

const activeBlock = computed(
  () => blockById.value[selectedId.value] ?? IMPACT_CANVAS_BLOCKS[0],
)

function selectBlock(id: string) {
  selectedId.value = id
}

function cycleBlock(delta: number) {
  const idx = IMPACT_CANVAS_BLOCKS.findIndex((b) => b.id === selectedId.value)
  const nextIdx = (idx + delta + IMPACT_CANVAS_BLOCKS.length) % IMPACT_CANVAS_BLOCKS.length
  selectedId.value = IMPACT_CANVAS_BLOCKS[nextIdx].id
}
</script>

<template>
  <div class="canvas-wrapper">
    <!-- Grade arquitetônica completa dos 11 blocos -->
    <div
      class="canvas-grid"
      role="region"
      aria-label="Business Model Canvas de Impacto com 11 blocos"
    >
      <!-- Faixa Superior: Propósito da Missão (Destaque próprio) -->
      <button
        type="button"
        class="canvas-cell cell-purpose"
        :class="{ 'is-selected': selectedId === 'proposito-da-missao' }"
        :aria-pressed="selectedId === 'proposito-da-missao'"
        :aria-label="`Bloco ${blockById['proposito-da-missao'].exactName}`"
        @click="selectBlock('proposito-da-missao')"
      >
        <div class="cell-head">
          <span class="cell-code mono-num">01</span>
          <span class="cell-title">{{ blockById['proposito-da-missao'].exactName }}</span>
          <span class="cell-pill">Norte Estratégico</span>
        </div>
        <p class="cell-summary">{{ blockById['proposito-da-missao'].shortSummary }}</p>
      </button>

      <!-- Corpo Central: 5 colunas clássicas adaptadas -->
      <div class="canvas-middle">
        <!-- Coluna 1: Parceiros -->
        <button
          type="button"
          class="canvas-cell span-2-rows"
          :class="{ 'is-selected': selectedId === 'parceiros' }"
          :aria-pressed="selectedId === 'parceiros'"
          :aria-label="`Bloco ${blockById['parceiros'].exactName}`"
          @click="selectBlock('parceiros')"
        >
          <div class="cell-head">
            <span class="cell-code mono-num">02</span>
            <span class="cell-title">{{ blockById['parceiros'].exactName }}</span>
          </div>
          <p class="cell-summary">{{ blockById['parceiros'].shortSummary }}</p>
        </button>

        <!-- Coluna 2: Atividades Chaves + Recursos Chaves -->
        <button
          type="button"
          class="canvas-cell"
          :class="{ 'is-selected': selectedId === 'atividades-chaves' }"
          :aria-pressed="selectedId === 'atividades-chaves'"
          :aria-label="`Bloco ${blockById['atividades-chaves'].exactName}`"
          @click="selectBlock('atividades-chaves')"
        >
          <div class="cell-head">
            <span class="cell-code mono-num">03</span>
            <span class="cell-title">{{ blockById['atividades-chaves'].exactName }}</span>
          </div>
          <p class="cell-summary">{{ blockById['atividades-chaves'].shortSummary }}</p>
        </button>

        <!-- Coluna 3: Oferta de Valor -->
        <button
          type="button"
          class="canvas-cell span-2-rows cell-value"
          :class="{ 'is-selected': selectedId === 'oferta-de-valor' }"
          :aria-pressed="selectedId === 'oferta-de-valor'"
          :aria-label="`Bloco ${blockById['oferta-de-valor'].exactName}`"
          @click="selectBlock('oferta-de-valor')"
        >
          <div class="cell-head">
            <span class="cell-code mono-num">05</span>
            <span class="cell-title">{{ blockById['oferta-de-valor'].exactName }}</span>
          </div>
          <p class="cell-summary">{{ blockById['oferta-de-valor'].shortSummary }}</p>
        </button>

        <!-- Coluna 4: Relacionamento + Canais -->
        <button
          type="button"
          class="canvas-cell"
          :class="{ 'is-selected': selectedId === 'relacionamento' }"
          :aria-pressed="selectedId === 'relacionamento'"
          :aria-label="`Bloco ${blockById['relacionamento'].exactName}`"
          @click="selectBlock('relacionamento')"
        >
          <div class="cell-head">
            <span class="cell-code mono-num">06</span>
            <span class="cell-title">{{ blockById['relacionamento'].exactName }}</span>
          </div>
          <p class="cell-summary">{{ blockById['relacionamento'].shortSummary }}</p>
        </button>

        <!-- Coluna 5: Segmento do Cliente -->
        <button
          type="button"
          class="canvas-cell span-2-rows"
          :class="{ 'is-selected': selectedId === 'segmento-do-cliente' }"
          :aria-pressed="selectedId === 'segmento-do-cliente'"
          :aria-label="`Bloco ${blockById['segmento-do-cliente'].exactName}`"
          @click="selectBlock('segmento-do-cliente')"
        >
          <div class="cell-head">
            <span class="cell-code mono-num">08</span>
            <span class="cell-title">{{ blockById['segmento-do-cliente'].exactName }}</span>
          </div>
          <p class="cell-summary">{{ blockById['segmento-do-cliente'].shortSummary }}</p>
        </button>

        <!-- Linha 2 da Coluna 2: Recursos Chaves -->
        <button
          type="button"
          class="canvas-cell"
          :class="{ 'is-selected': selectedId === 'recursos-chaves' }"
          :aria-pressed="selectedId === 'recursos-chaves'"
          :aria-label="`Bloco ${blockById['recursos-chaves'].exactName}`"
          @click="selectBlock('recursos-chaves')"
        >
          <div class="cell-head">
            <span class="cell-code mono-num">04</span>
            <span class="cell-title">{{ blockById['recursos-chaves'].exactName }}</span>
          </div>
          <p class="cell-summary">{{ blockById['recursos-chaves'].shortSummary }}</p>
        </button>

        <!-- Linha 2 da Coluna 4: Canais de Vendas -->
        <button
          type="button"
          class="canvas-cell"
          :class="{ 'is-selected': selectedId === 'canais-de-vendas' }"
          :aria-pressed="selectedId === 'canais-de-vendas'"
          :aria-label="`Bloco ${blockById['canais-de-vendas'].exactName}`"
          @click="selectBlock('canais-de-vendas')"
        >
          <div class="cell-head">
            <span class="cell-code mono-num">07</span>
            <span class="cell-title">{{ blockById['canais-de-vendas'].exactName }}</span>
          </div>
          <p class="cell-summary">{{ blockById['canais-de-vendas'].shortSummary }}</p>
        </button>
      </div>

      <!-- Base Financeira: Estruturas de Custos + Fontes de Receita -->
      <div class="canvas-finance-row">
        <button
          type="button"
          class="canvas-cell"
          :class="{ 'is-selected': selectedId === 'estruturas-de-custos' }"
          :aria-pressed="selectedId === 'estruturas-de-custos'"
          :aria-label="`Bloco ${blockById['estruturas-de-custos'].exactName}`"
          @click="selectBlock('estruturas-de-custos')"
        >
          <div class="cell-head">
            <span class="cell-code mono-num">09</span>
            <span class="cell-title">{{ blockById['estruturas-de-custos'].exactName }}</span>
          </div>
          <p class="cell-summary">{{ blockById['estruturas-de-custos'].shortSummary }}</p>
        </button>

        <button
          type="button"
          class="canvas-cell"
          :class="{ 'is-selected': selectedId === 'fontes-de-receita' }"
          :aria-pressed="selectedId === 'fontes-de-receita'"
          :aria-label="`Bloco ${blockById['fontes-de-receita'].exactName}`"
          @click="selectBlock('fontes-de-receita')"
        >
          <div class="cell-head">
            <span class="cell-code mono-num">10</span>
            <span class="cell-title">{{ blockById['fontes-de-receita'].exactName }}</span>
          </div>
          <p class="cell-summary">{{ blockById['fontes-de-receita'].shortSummary }}</p>
        </button>
      </div>

      <!-- Faixa Inferior de Destaque Próprio: Impacto 4D -->
      <button
        type="button"
        class="canvas-cell cell-impact4d"
        :class="{ 'is-selected': selectedId === 'impacto-4d' }"
        :aria-pressed="selectedId === 'impacto-4d'"
        :aria-label="`Bloco ${blockById['impacto-4d'].exactName}`"
        @click="selectBlock('impacto-4d')"
      >
        <div class="cell-head">
          <span class="cell-code mono-num">11</span>
          <span class="cell-title">{{ blockById['impacto-4d'].exactName }}</span>
          <span class="cell-pill is-ochre">Social · Cultural · Econômico · Ambiental</span>
        </div>
        <p class="cell-summary">{{ blockById['impacto-4d'].shortSummary }}</p>
      </button>
    </div>

    <!-- Inspetor Lateral de Leitura Detalhada -->
    <aside class="canvas-inspector ed-panel" aria-live="polite">
      <div class="inspector-top">
        <div class="inspector-nav-row">
          <span class="inspector-index mono-num">Bloco {{ activeBlock.code }} / 11</span>
          <div class="inspector-arrows">
            <button
              type="button"
              class="nav-mini-btn"
              aria-label="Bloco anterior do Canvas"
              @click="cycleBlock(-1)"
            >
              ←
            </button>
            <button
              type="button"
              class="nav-mini-btn"
              aria-label="Próximo bloco do Canvas"
              @click="cycleBlock(1)"
            >
              →
            </button>
          </div>
        </div>

        <h3 class="inspector-title">{{ activeBlock.exactName }}</h3>
        <StatusBadge :status="activeBlock.status" />
      </div>

      <ul class="inspector-list">
        <li v-for="point in activeBlock.highlights" :key="point">
          {{ point }}
        </li>
      </ul>

      <div class="inspector-governance">
        <span class="gov-label">Critério de integridade</span>
        <p class="gov-text">{{ activeBlock.governanceNote }}</p>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.canvas-wrapper {
  display: grid;
  grid-template-columns: 1.62fr 0.78fr;
  gap: 14px;
  flex: 1;
  min-height: 0;
}

.canvas-grid {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-height: 0;
}

.canvas-middle {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 7px;
  flex: 1;
  min-height: 0;
}

.span-2-rows {
  grid-row: span 2;
}

.canvas-finance-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
}

.canvas-cell {
  text-align: left;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 8px 10px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: var(--ink-primary);
  transition: border-color 140ms ease, background-color 140ms ease;
}

.canvas-cell:hover {
  border-color: var(--accent-green);
}

.canvas-cell.cell-purpose {
  background-color: #eef5f1;
  border-color: #a9cbbd;
  padding: 9px 12px;
}

.canvas-cell.cell-value {
  background-color: #f9f8f2;
  border-color: #b7c9be;
}

.canvas-cell.cell-impact4d {
  background-color: #f6efe6;
  border-color: #d9c09f;
  padding: 9px 12px;
}

.canvas-cell.is-selected {
  background-color: var(--bg-petrol) !important;
  border-color: var(--bg-petrol) !important;
  color: #f7f7f2 !important;
}

.cell-head {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.cell-code {
  font-size: 11px;
  font-weight: 700;
  color: var(--accent-green);
}

.canvas-cell.is-selected .cell-code {
  color: #8fd4b8;
}

.cell-title {
  font-size: 13.5px;
  font-weight: 800;
  line-height: 1.15;
}

.cell-pill {
  margin-left: auto;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 3px;
  background-color: #d9ebe2;
  color: var(--accent-green-strong);
}

.cell-pill.is-ochre {
  background-color: #ead6bc;
  color: var(--accent-ochre-strong);
}

.canvas-cell.is-selected .cell-pill {
  background-color: #214e44;
  color: #d5f2e6;
}

.cell-summary {
  font-size: 12.2px !important;
  line-height: 1.3 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}

.canvas-cell.is-selected .cell-summary {
  color: #d2e2dc !important;
}

.canvas-inspector {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
}

.inspector-top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

.inspector-nav-row {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.inspector-index {
  font-size: 12px;
  font-weight: 700;
  color: var(--accent-green);
}

.inspector-arrows {
  display: flex;
  gap: 6px;
}

.nav-mini-btn {
  width: 28px;
  height: 26px;
  border: 1px solid var(--border-line);
  background-color: var(--bg-subtle);
  border-radius: 3px;
  font-size: 13px;
  font-weight: 700;
  color: var(--ink-primary);
  cursor: pointer;
}

.inspector-title {
  font-size: 21px !important;
  font-weight: 800 !important;
  line-height: 1.18 !important;
  margin: 2px 0 !important;
  color: var(--ink-primary);
}

.inspector-list {
  margin: 0 !important;
  padding-left: 18px !important;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.inspector-list li {
  font-size: 14px !important;
  line-height: 1.42 !important;
  color: var(--ink-primary);
}

.inspector-governance {
  background-color: var(--bg-subtle);
  border-left: 3px solid var(--accent-green);
  padding: 9px 11px;
  border-radius: 0 3px 3px 0;
}

.gov-label {
  display: block;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent-green-strong);
  margin-bottom: 2px;
}

.gov-text {
  font-size: 13px !important;
  line-height: 1.35 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}
</style>
