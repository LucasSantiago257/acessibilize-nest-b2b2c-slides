<script setup lang="ts">
import { PRODUCT_BASELINE } from '../data/businessModel'
import StatusBadge from './StatusBadge.vue'
</script>

<template>
  <div class="thesis-grid">
    <!-- Coluna 1: Para Pessoas -->
    <section class="thesis-col ed-panel">
      <div class="col-top">
        <span class="col-kicker">Lado Cidadão · B2C</span>
        <StatusBadge status="Implementado" />
      </div>
      <h3 class="col-heading">Para pessoas e acompanhantes</h3>
      <p class="col-problem">
        <strong>O problema:</strong> sair para lazer, cultura ou alimentação envolve incerteza
        quando não há dados verificáveis sobre barreiras físicas, visuais e auditivas.
      </p>

      <div class="col-divider" />

      <ul class="col-points">
        <li>
          <strong>Acesso essencial sempre gratuito:</strong> mapa colaborativo em Salvador com
          <span class="mono-num">{{ PRODUCT_BASELINE.initialRealPlaces }}</span> locais reais do
          OpenStreetMap (<span class="mono-num">{{
            PRODUCT_BASELINE.osmPlacesWithAccessibilityMetadata
          }}</span>
          com algum metadado inicial, incluindo limitações).
        </li>
        <li>
          <strong>Avaliação granular:</strong> médias independentes de 1 a 5 estrelas por dimensão
          (física, visual e auditiva) e histórico compartilhado de relatos.
        </li>
        <li>
          <strong>Camada opcional Plus (R$ 29,90/mês):</strong> remoção de anúncios, recomendações
          por visitas registradas e descontos de até 15% em parceiros elegíveis.
        </li>
      </ul>
    </section>

    <!-- Ponte Central: Tese Acessibilize -->
    <div class="bridge-col">
      <div class="bridge-box">
        <span class="bridge-label">Ponte B2B2C</span>
        <strong class="bridge-name">Acessibilize</strong>
        <p class="bridge-text">
          Conecta descoberta confiável de acessibilidade a um canal ético de divulgação e atribuição
          de clientes.
        </p>
        <div class="bridge-guardrail">
          Informação pública e notas comunitárias jamais são condicionadas a pagamento.
        </div>
      </div>
    </div>

    <!-- Coluna 2: Para Parceiros -->
    <section class="thesis-col ed-panel is-partner-col">
      <div class="col-top">
        <span class="col-kicker">Lado Estabelecimentos · B2B</span>
        <StatusBadge status="Piloto proposto" />
      </div>
      <h3 class="col-heading">Para parceiros de lazer</h3>
      <p class="col-problem">
        <strong>A oportunidade:</strong> restaurantes, museus, parques privados e turismo carecem de
        canais segmentados para alcançar público interessado em experiências inclusivas.
      </p>

      <div class="col-divider" />

      <ul class="col-points">
        <li>
          <strong>Divulgação qualificada e identificada:</strong> presença patrocinada clara para
          atrair moradores, famílias e turistas em busca de lazer.
        </li>
        <li>
          <strong>Aquisição mensurável no piloto:</strong> oferta opcional de descontos (até 15% no
          Plus, conforme regras visíveis) com atribuição por código/QR no local.
        </li>
        <li>
          <strong>Alinhamento de incentivos:</strong> remuneração baseada em divulgação e comissão
          negociada sobre vendas atribuídas, sem compra de selos ou avaliações.
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.thesis-grid {
  display: grid;
  grid-template-columns: 1fr 228px 1fr;
  gap: 14px;
  align-items: stretch;
  flex: 1;
  min-height: 0;
}

.thesis-col {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.thesis-col.is-partner-col {
  background-color: #fbfaf5;
}

.col-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.col-kicker {
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--accent-green);
}

.col-heading {
  font-size: 24px !important;
  font-weight: 800 !important;
  margin: 0 !important;
  color: var(--ink-primary);
}

.col-problem {
  font-size: 15.5px !important;
  line-height: 1.44 !important;
  color: var(--ink-secondary) !important;
  margin: 0 !important;
}

.col-problem strong {
  color: var(--ink-primary);
}

.col-divider {
  height: 1px;
  background-color: var(--border-line);
}

.col-points {
  margin: 0 !important;
  padding-left: 18px !important;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.col-points li {
  font-size: 15px !important;
  line-height: 1.44 !important;
  color: var(--ink-primary);
}

.bridge-col {
  display: flex;
  align-items: center;
  justify-content: center;
}

.bridge-box {
  background-color: var(--bg-petrol);
  color: #f7f7f2;
  border-radius: 4px;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-align: center;
  border: 1px solid #244d44;
}

.bridge-label {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: #8fd4b8;
}

.bridge-name {
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.bridge-text {
  font-size: 13.8px !important;
  line-height: 1.42 !important;
  color: #cfe1da !important;
  margin: 0 !important;
}

.bridge-guardrail {
  margin-top: 4px;
  padding-top: 10px;
  border-top: 1px solid #2b574e;
  font-size: 12.2px;
  line-height: 1.35;
  color: #f0cfa5;
  font-weight: 600;
}
</style>
