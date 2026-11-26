<script setup lang="ts">
import { computed, ref } from 'vue'
import { ACTION_PLAN_5W2H } from '../data/roadmap'
import StatusBadge from './StatusBadge.vue'

const selectedId = ref<string>(ACTION_PLAN_5W2H[0].id)

const activeAction = computed(
  () => ACTION_PLAN_5W2H.find((a) => a.id === selectedId.value) ?? ACTION_PLAN_5W2H[0],
)

function selectAction(id: string) {
  selectedId.value = id
}

function onKeyNav(event: KeyboardEvent, idx: number) {
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
    event.preventDefault()
    selectedId.value = ACTION_PLAN_5W2H[(idx + 1) % ACTION_PLAN_5W2H.length].id
  } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
    event.preventDefault()
    selectedId.value =
      ACTION_PLAN_5W2H[(idx - 1 + ACTION_PLAN_5W2H.length) % ACTION_PLAN_5W2H.length].id
  }
}
</script>

<template>
  <div class="plan-explorer">
    <!-- Lista lateral das 7 iniciativas -->
    <div class="actions-list" role="tablist" aria-label="Iniciativas do plano de ação 5W2H">
      <button
        v-for="(action, idx) in ACTION_PLAN_5W2H"
        :key="action.id"
        type="button"
        role="tab"
        class="action-tab"
        :class="{ 'is-active': action.id === selectedId }"
        :aria-selected="action.id === selectedId"
        @click="selectAction(action.id)"
        @keydown="onKeyNav($event, idx)"
      >
        <span class="tab-order mono-num">0{{ action.order }}</span>
        <div class="tab-body">
          <span class="tab-title">{{ action.what }}</span>
          <span class="tab-meta">{{ action.when }} · {{ action.stage }}</span>
        </div>
      </button>
    </div>

    <!-- Ficha completa com as 7 respostas 5W2H -->
    <div class="w2h-detail ed-panel" role="tabpanel" aria-live="polite">
      <div class="detail-top">
        <div>
          <span class="detail-kicker">
            Iniciativa 0{{ activeAction.order }} / 07 · Estágio: {{ activeAction.stage }}
          </span>
          <h3 class="detail-what">{{ activeAction.what }}</h3>
        </div>
        <StatusBadge
          :status="activeAction.stage === 'Expansão' ? 'Meta 2029' : 'Piloto proposto'"
        />
      </div>

      <div class="w2h-grid">
        <div class="w-card span-full">
          <span class="w-tag">What · O quê</span>
          <p class="w-val is-strong">{{ activeAction.what }} — {{ activeAction.dependencyLabel }}</p>
        </div>

        <div class="w-card">
          <span class="w-tag">Why · Por quê</span>
          <p class="w-val">{{ activeAction.why }}</p>
        </div>

        <div class="w-card">
          <span class="w-tag">How · Como</span>
          <p class="w-val">{{ activeAction.how }}</p>
        </div>

        <div class="w-card">
          <span class="w-tag">Where · Onde</span>
          <p class="w-val">{{ activeAction.where }}</p>
        </div>

        <div class="w-card">
          <span class="w-tag">When · Quando (Meta)</span>
          <p class="w-val mono-num">{{ activeAction.when }}</p>
        </div>

        <div class="w-card">
          <span class="w-tag">Who · Quem</span>
          <p class="w-val">{{ activeAction.who }}</p>
        </div>

        <div class="w-card is-cost">
          <span class="w-tag">How much · Quanto custa</span>
          <p class="w-val">{{ activeAction.howMuch }}</p>
        </div>
      </div>

      <p class="plan-disclaimer">
        Alocação orçamentária alinhada ao cronograma de implantação 2026–2029 e integrada à folha
        operacional projetada nas fases de operação e escala.
      </p>
    </div>
  </div>
</template>

<style scoped>
.plan-explorer {
  display: grid;
  grid-template-columns: 0.78fr 1.42fr;
  gap: 16px;
  flex: 1;
  min-height: 0;
}

.actions-list {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
}

.action-tab {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-line);
  border-radius: 4px;
  text-align: left;
  cursor: pointer;
  color: var(--ink-primary);
  transition: border-color 140ms ease, background-color 140ms ease;
}

.action-tab:hover {
  border-color: var(--accent-green);
}

.action-tab.is-active {
  background-color: var(--bg-petrol);
  border-color: var(--bg-petrol);
  color: #f7f7f2;
}

.tab-order {
  font-size: 13px;
  font-weight: 700;
  color: var(--accent-green);
  flex-shrink: 0;
}

.action-tab.is-active .tab-order {
  color: #8fd4b8;
}

.tab-body {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.tab-title {
  font-size: 14px;
  font-weight: 800;
  line-height: 1.2;
}

.tab-meta {
  font-size: 11.5px;
  color: var(--ink-secondary);
}

.action-tab.is-active .tab-meta {
  color: #bdd3ca;
}

.w2h-detail {
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
}

.detail-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border-line);
}

.detail-kicker {
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent-green);
}

.detail-what {
  font-size: 22px !important;
  font-weight: 800 !important;
  margin: 2px 0 0 0 !important;
  color: var(--ink-primary);
}

.w2h-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
}

.w-card {
  background-color: #fafaf6;
  border: 1px solid var(--border-line);
  border-radius: 4px;
  padding: 9px 12px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.w-card.span-full {
  grid-column: span 2;
  background-color: #eef5f1;
  border-color: #b5d2c4;
}

.w-card.is-cost {
  background-color: #f6efe5;
  border-color: #dbc29f;
}

.w-tag {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent-green-strong);
}

.w-card.is-cost .w-tag {
  color: var(--accent-ochre-strong);
}

.w-val {
  font-size: 13.5px !important;
  line-height: 1.36 !important;
  color: var(--ink-primary) !important;
  margin: 0 !important;
}

.w-val.is-strong {
  font-weight: 700;
}

.plan-disclaimer {
  font-size: 12px !important;
  line-height: 1.3 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}
</style>
