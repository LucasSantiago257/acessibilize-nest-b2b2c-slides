<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  B2B2C_FLOW_STEPS,
  NON_NEGOTIABLE_PRINCIPLES,
} from '../data/businessModel'
import StatusBadge from './StatusBadge.vue'

const activeStepId = ref<number>(1)

const activeStep = computed(
  () => B2B2C_FLOW_STEPS.find((s) => s.id === activeStepId.value) ?? B2B2C_FLOW_STEPS[0],
)

function selectStep(id: number) {
  activeStepId.value = id
}

function onStepKeydown(event: KeyboardEvent, index: number) {
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    event.preventDefault()
    const next = B2B2C_FLOW_STEPS[(index + 1) % B2B2C_FLOW_STEPS.length]
    activeStepId.value = next.id
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    event.preventDefault()
    const prev =
      B2B2C_FLOW_STEPS[(index - 1 + B2B2C_FLOW_STEPS.length) % B2B2C_FLOW_STEPS.length]
    activeStepId.value = prev.id
  }
}
</script>

<template>
  <div class="b2b2c-root">
    <!-- Circuito visual de 3 nós principais + retorno independente -->
    <div class="circuit-diagram ed-panel" role="region" aria-label="Diagrama do circuito B2B2C">
      <div class="nodes-row">
        <div
          class="node-card"
          :class="{ 'is-highlighted': activeStep.actor === 'Parceiro de lazer' }"
        >
          <div class="node-kicker">Lado B2B · Oferta &amp; Serviço</div>
          <div class="node-title">Parceiro de lazer</div>
          <p class="node-text">
            Restaurantes, museus, parques e turismo contratam divulgação e concedem
            <strong>desconto de até 15% (Plus)</strong> no atendimento.
          </p>
          <div class="node-pill">Transação ocorre no estabelecimento</div>
        </div>

        <div class="connector-col" aria-hidden="true">
          <div class="arrow-label">Oferta patrocinada identificada</div>
          <svg viewBox="0 0 120 26" class="connector-svg">
            <line x1="4" y1="13" x2="108" y2="13" stroke="#2E8062" stroke-width="2.2" />
            <polygon points="108,7 118,13 108,19" fill="#2E8062" />
          </svg>
          <div class="arrow-sub">Comissão contratada (100% Acessibilize)</div>
        </div>

        <div
          class="node-card node-platform"
          :class="{
            'is-highlighted':
              activeStep.actor === 'Acessibilize' ||
              activeStep.actor === 'Conciliação & Governança',
          }"
        >
          <div class="node-kicker">Canal de Descoberta &amp; Atribuição</div>
          <div class="node-title">Acessibilize</div>
          <p class="node-text">
            Mantém dados de acessibilidade gratuitos, identifica publicidade, emite
            <strong>código/QR elegível</strong> e concilia a indicação.
          </p>
          <div class="node-pill is-green">Médias de estrelas blindadas</div>
        </div>

        <div class="connector-col" aria-hidden="true">
          <div class="arrow-label">Dados gratuitos + código/QR</div>
          <svg viewBox="0 0 120 26" class="connector-svg">
            <line x1="4" y1="13" x2="108" y2="13" stroke="#2E8062" stroke-width="2.2" />
            <polygon points="108,7 118,13 108,19" fill="#2E8062" />
          </svg>
          <div class="arrow-sub">Relato comunitário pós-visita</div>
        </div>

        <div
          class="node-card"
          :class="{ 'is-highlighted': activeStep.actor === 'Usuário' }"
        >
          <div class="node-kicker">Lado B2C · Autonomia &amp; Benefício</div>
          <div class="node-title">Pessoa usuária</div>
          <p class="node-text">
            Consulta recursos físicos, visuais e auditivos sem custo; no Plus (R$ 29,90), acessa
            benefícios em parceiros participantes.
          </p>
          <div class="node-pill">Avalia de 1 a 5 estrelas com isenção</div>
        </div>
      </div>

      <div class="return-loop">
        <span class="loop-tag">Retorno direto B2C no local:</span>
        <span>
          O usuário apresenta comprovação no estabelecimento → recebe o desconto sobre o serviço →
          mantém liberdade total para publicar avaliação positiva ou crítica.
        </span>
      </div>
    </div>

    <!-- Stepper interativo das 7 etapas de atribuição e governança -->
    <div class="governance-explorer">
      <div class="steps-rail" role="tablist" aria-label="Etapas de atribuição e governança B2B2C">
        <button
          v-for="(step, idx) in B2B2C_FLOW_STEPS"
          :key="step.id"
          type="button"
          role="tab"
          class="step-btn"
          :class="{ 'is-active': step.id === activeStepId }"
          :aria-selected="step.id === activeStepId"
          :aria-label="`Etapa ${step.id}: ${step.shortTitle}`"
          @click="selectStep(step.id)"
          @keydown="onStepKeydown($event, idx)"
        >
          <span class="step-num mono-num">0{{ step.id }}</span>
          <span class="step-name">{{ step.shortTitle }}</span>
        </button>
      </div>

      <div class="step-detail ed-panel" role="tabpanel" aria-live="polite">
        <div class="detail-top">
          <div>
            <div class="detail-actor">Etapa 0{{ activeStep.id }} · {{ activeStep.actor }}</div>
            <h3 class="detail-heading">{{ activeStep.shortTitle }}</h3>
          </div>
          <StatusBadge :status="activeStep.status" />
        </div>
        <p class="detail-desc">{{ activeStep.description }}</p>
        <div class="detail-rule">
          <strong>Salvaguarda de governança:</strong> {{ activeStep.governanceRule }}
        </div>
      </div>
    </div>

    <!-- Faixa síntese de princípios inegociáveis -->
    <div class="principles-bar">
      <div
        v-for="item in NON_NEGOTIABLE_PRINCIPLES"
        :key="item.title"
        class="principle-item"
      >
        <span class="principle-title">{{ item.title }}:</span>
        <span class="principle-text">{{ item.detail }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.b2b2c-root {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  min-height: 0;
}

.circuit-diagram {
  padding: 14px 18px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nodes-row {
  display: grid;
  grid-template-columns: 1fr 126px 1.06fr 126px 1fr;
  align-items: stretch;
  gap: 8px;
}

.node-card {
  border: 1px solid var(--border-line);
  background-color: #fafaf6;
  border-radius: 4px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: border-color 180ms ease, background-color 180ms ease;
}

.node-card.node-platform {
  background-color: #eef5f1;
  border-color: #9ec4b5;
}

.node-card.is-highlighted {
  border-color: var(--accent-green);
  box-shadow: inset 0 0 0 1px var(--accent-green);
}

.node-kicker {
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-secondary);
  margin-bottom: 3px;
}

.node-title {
  font-size: 19px;
  font-weight: 800;
  color: var(--ink-primary);
  margin-bottom: 5px;
}

.node-text {
  font-size: 14px !important;
  line-height: 1.38 !important;
  color: var(--ink-secondary);
  margin: 0 0 8px 0 !important;
}

.node-text strong {
  color: var(--ink-primary);
}

.node-pill {
  font-size: 12px;
  font-weight: 700;
  color: var(--ink-primary);
  background-color: #e9ede9;
  padding: 4px 8px;
  border-radius: 3px;
  align-self: flex-start;
}

.node-pill.is-green {
  background-color: #d7ebe2;
  color: var(--accent-green-strong);
}

.connector-col {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 3px;
}

.connector-svg {
  width: 100%;
  height: 22px;
}

.arrow-label {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--accent-green-strong);
  line-height: 1.2;
}

.arrow-sub {
  font-size: 11px;
  color: var(--ink-secondary);
  line-height: 1.2;
}

.return-loop {
  border-top: 1px dashed var(--border-line);
  padding-top: 8px;
  font-size: 13.5px;
  color: var(--ink-secondary);
  display: flex;
  gap: 8px;
  align-items: baseline;
}

.loop-tag {
  font-weight: 700;
  color: var(--accent-ochre-strong);
  white-space: nowrap;
}

.governance-explorer {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 12px;
  align-items: stretch;
}

.steps-rail {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
}

.step-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  text-align: left;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-line);
  border-radius: 4px;
  cursor: pointer;
  color: var(--ink-primary);
  transition: border-color 150ms ease, background-color 150ms ease;
}

.step-btn:last-child {
  grid-column: span 2;
}

.step-btn:hover {
  border-color: var(--border-strong);
}

.step-btn.is-active {
  background-color: var(--bg-petrol);
  border-color: var(--bg-petrol);
  color: #f7f7f2;
}

.step-num {
  font-size: 12px;
  font-weight: 600;
  color: var(--accent-green);
  flex-shrink: 0;
}

.step-btn.is-active .step-num {
  color: #8fd4b8;
}

.step-name {
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.2;
}

.step-detail {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
}

.detail-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.detail-actor {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent-green);
}

.detail-heading {
  font-size: 18px !important;
  font-weight: 800 !important;
  margin: 2px 0 0 0 !important;
  color: var(--ink-primary);
}

.detail-desc {
  font-size: 14.5px !important;
  line-height: 1.42 !important;
  color: var(--ink-primary) !important;
  margin: 0 !important;
}

.detail-rule {
  background-color: var(--bg-subtle);
  border-left: 3px solid var(--accent-ochre);
  padding: 7px 10px;
  font-size: 13px;
  color: var(--ink-secondary);
}

.detail-rule strong {
  color: var(--ink-primary);
}

.principles-bar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--border-line);
}

.principle-item {
  font-size: 12.5px;
  line-height: 1.32;
  color: var(--ink-secondary);
}

.principle-title {
  font-weight: 800;
  color: var(--ink-primary);
  display: block;
}
</style>
