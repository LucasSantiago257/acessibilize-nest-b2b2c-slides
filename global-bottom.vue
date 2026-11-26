<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const { currentSlideNo, total } = useNav()

const sectionMap: Record<number, string> = {
  1: 'Abertura',
  2: 'Problema e Tese',
  3: 'Modelo Comercial B2B2C',
  4: 'Economia da Indicação',
  5: 'Simulação: 10.000 Comissões/Mês',
  6: 'Canvas de Impacto (11 Blocos)',
  7: 'Síntese do Modelo',
  8: 'Análise SWOT (FOFA)',
  9: 'Estratégia Cruzada',
  10: 'Roteiro 5W2H (2026–2029)',
  11: 'Plano de Ação 5W2H',
  12: 'Expansão Geográfica',
  13: 'Composição de Receita 2029',
  14: 'Viabilidade e Cenários',
  15: 'Compromissos de Escala',
}

const isDarkSlide = computed(() => currentSlideNo.value === 1 || currentSlideNo.value === 15)
const currentSection = computed(() => sectionMap[currentSlideNo.value] ?? 'Apresentação')
const progressPct = computed(() =>
  total.value > 0 ? Math.min(100, Math.round((currentSlideNo.value / total.value) * 100)) : 0,
)
const formattedCurrent = computed(() => String(currentSlideNo.value).padStart(2, '0'))
const formattedTotal = computed(() => String(total.value).padStart(2, '0'))
</script>

<template>
  <footer
    class="ed-global-footer"
    :class="{ 'is-dark': isDarkSlide }"
    aria-label="Rodapé de progresso da apresentação"
  >
    <div class="footer-inner">
      <div class="footer-brand">
        <span class="brand-dot" aria-hidden="true" />
        <span>Acessibilize / UC NEST — Entrega 2</span>
      </div>

      <div class="footer-section">
        <span class="section-label">{{ currentSection }}</span>
        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" :style="{ width: `${progressPct}%` }" />
        </div>
      </div>

      <div class="footer-page mono-num">
        {{ formattedCurrent }} / {{ formattedTotal }}
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ed-global-footer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 34px;
  padding: 0 58px;
  display: flex;
  align-items: center;
  pointer-events: none;
  z-index: 20;
  color: #586e65;
  font-size: 12.5px;
  font-weight: 600;
}

.ed-global-footer.is-dark {
  color: #9eb7ae;
}

.footer-inner {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #cfd9d2;
  padding-top: 6px;
}

.ed-global-footer.is-dark .footer-inner {
  border-top-color: #254b43;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  letter-spacing: 0.02em;
}

.brand-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #2e8062;
}

.ed-global-footer.is-dark .brand-dot {
  background-color: #c68d4f;
}

.footer-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.section-label {
  letter-spacing: 0.03em;
}

.progress-track {
  width: 110px;
  height: 3px;
  background-color: #dce4de;
  border-radius: 2px;
  overflow: hidden;
}

.ed-global-footer.is-dark .progress-track {
  background-color: #244941;
}

.progress-fill {
  height: 100%;
  background-color: #2e8062;
  transition: width 200ms ease;
}

.ed-global-footer.is-dark .progress-fill {
  background-color: #8fd4b8;
}

.footer-page {
  font-size: 12.5px;
  letter-spacing: 0.04em;
}
</style>
