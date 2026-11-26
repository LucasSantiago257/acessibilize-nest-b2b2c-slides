<script setup lang="ts">
import StatusBadge from './StatusBadge.vue'
</script>

<template>
  <div class="cover-slide">
    <div class="cover-top-meta">
      <span class="eyebrow">Empreendedorismo de Impacto · UC NEST — Entrega 2</span>
      <div class="cover-badges">
        <StatusBadge status="Implementado" />
        <StatusBadge status="Piloto proposto" />
      </div>
    </div>

    <div class="cover-main">
      <h1 class="cover-hero-title">
        Acessibilize — informação<br />que abre caminhos.
      </h1>
      <p class="cover-subtitle">
        Estratégia B2B2C e plano de escala | UC NEST, Entrega 2
      </p>
      <p class="cover-statement">
        Da base colaborativa já funcional em Salvador a um modelo sustentável que conecta pessoas,
        informação gratuita de acessibilidade e estabelecimentos de lazer — sem abrir mão da
        isenção.
      </p>
    </div>

    <div
      class="cover-route-visual"
      aria-label="Rota simbólica conectando Pessoa, Acessibilize e Parceiro de Lazer"
    >
      <svg viewBox="0 0 1180 124" class="route-svg">
        <path
          d="M 60 76 L 390 76 L 455 38 L 765 38 L 830 76 L 1120 76"
          fill="none"
          stroke="#2E8062"
          stroke-width="2.5"
        />
        <line
          x1="60"
          y1="76"
          x2="1120"
          y2="76"
          stroke="#254C44"
          stroke-width="1"
          stroke-dasharray="4 6"
        />

        <circle cx="150" cy="76" r="10" fill="#C68D4F" />
        <circle
          cx="150"
          cy="76"
          r="18"
          fill="none"
          stroke="#C68D4F"
          stroke-width="1.2"
          opacity="0.55"
        />
        <text x="150" y="108" text-anchor="middle" class="route-node-title">
          01 · Pessoa Usuária
        </text>

        <circle cx="610" cy="38" r="11" fill="#2E8062" stroke="#F7F7F2" stroke-width="2.5" />
        <text x="610" y="18" text-anchor="middle" class="route-node-title is-bright">
          02 · Plataforma Acessibilize
        </text>
        <text x="610" y="68" text-anchor="middle" class="route-node-sub">
          761 locais reais em Salvador · 3 dimensões
        </text>

        <circle cx="1010" cy="76" r="10" fill="#F7F7F2" />
        <circle
          cx="1010"
          cy="76"
          r="18"
          fill="none"
          stroke="#F7F7F2"
          stroke-width="1.2"
          opacity="0.4"
        />
        <text x="1010" y="108" text-anchor="middle" class="route-node-title">
          03 · Parceiro de Lazer
        </text>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.cover-slide {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
  padding: 10px 0 14px;
}
.cover-top-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.cover-badges {
  display: flex;
  gap: 8px;
}
.cover-main {
  max-width: 960px;
}
.cover-hero-title {
  font-size: 54px !important;
  line-height: 1.06 !important;
  letter-spacing: -0.028em !important;
  margin-bottom: 16px !important;
  color: #f7f7f2 !important;
}
.cover-subtitle {
  font-size: 24px !important;
  font-weight: 700 !important;
  color: #8fd4b8 !important;
  margin: 0 0 14px 0 !important;
}
.cover-statement {
  font-size: 20px !important;
  line-height: 1.46 !important;
  color: #c7dad3 !important;
  max-width: 850px;
  margin: 0 !important;
}
.cover-route-visual {
  border-top: 1px solid #244a42;
  padding-top: 18px;
}
.route-svg {
  width: 100%;
  height: 118px;
}
.route-node-title {
  fill: #dbe9e3;
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
}
.route-node-title.is-bright {
  fill: #ffffff;
  font-weight: 800;
}
.route-node-sub {
  fill: #98b8ad;
  font-size: 12px;
  font-weight: 600;
}
</style>
