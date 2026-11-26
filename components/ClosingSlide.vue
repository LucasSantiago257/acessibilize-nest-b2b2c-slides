<template>
  <div class="closing-slide">
    <div class="closing-top">
      <span class="eyebrow">14 · Síntese e Governança de Impacto</span>
      <h1 class="closing-title">Escalar sem comprometer a confiança.</h1>
      <p class="closing-lead">
        O modelo B2B2C cria sustentabilidade comercial para o Acessibilize desde que subordinado a
        três compromissos inegociáveis:
      </p>
    </div>

    <div class="commitments-grid">
      <div class="commit-card">
        <span class="commit-num mono-num">01</span>
        <h3>Informação essencial sempre gratuita</h3>
        <p>
          Consultar recursos físicos, visuais e auditivos é direito básico de autonomia urbana e
          permanece aberto no plano Essencial.
        </p>
      </div>

      <div class="commit-card">
        <span class="commit-num mono-num">02</span>
        <h3>Avaliações blindadas contra patrocínio</h3>
        <p>
          Parceiros comerciais contratam divulgação identificada e oferecem benefícios, mas nunca
          compram estrelas, selos ou remoção de críticas.
        </p>
      </div>

      <div class="commit-card">
        <span class="commit-num mono-num">03</span>
        <h3>Validação real com pessoas com deficiência</h3>
        <p>
          Testes supervisionados de acessibilidade digital, moderação responsável e proteção de
          dados (LGPD) precedem qualquer expansão.
        </p>
      </div>
    </div>

    <div class="closing-summary-box">
      <div class="summary-route">
        <span class="route-tag">Trajetória Planejada</span>
        <strong>Salvador (base real atual) → Fortaleza e Recife (2028) → SP, RJ e BH (2029)</strong>
        <span class="route-4d">
          Impacto 4D: inclusão social, participação cultural, vitalidade econômica para parceiros e
          potencial redução indireta de deslocamentos frustrados.
        </span>
      </div>
      <div class="academic-disclaimer">
        Nota acadêmica: indicadores financeiros de 2029, quadros de equipe e metas de adoção
        constituem projeções exploratórias para a UC NEST, sujeitas a validação empírica em piloto.
      </div>
    </div>

    <div class="closing-call">
      <span>Acessibilize. A cidade é de todo mundo.</span>
    </div>
  </div>
</template>

<style scoped>
.closing-slide {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
  padding: 4px 0 8px;
  gap: 14px;
}
.closing-title {
  font-size: 46px !important;
  line-height: 1.08 !important;
  color: #f7f7f2 !important;
  margin-bottom: 8px !important;
}
.closing-lead {
  font-size: 19px !important;
  line-height: 1.42 !important;
  color: #c4d8d0 !important;
  margin: 0 !important;
  max-width: 920px;
}
.commitments-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.commit-card {
  background-color: #163a33;
  border: 1px solid #29564d;
  border-radius: 4px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.commit-num {
  font-size: 13px;
  font-weight: 800;
  color: #c68d4f;
}
.commit-card h3 {
  font-size: 19px !important;
  font-weight: 800 !important;
  line-height: 1.24 !important;
  color: #ffffff !important;
  margin: 0 !important;
}
.commit-card p {
  font-size: 14.5px !important;
  line-height: 1.44 !important;
  color: #c7dad2 !important;
  margin: 0 !important;
}
.closing-summary-box {
  background-color: #0d2420;
  border: 1px solid #254b43;
  border-radius: 4px;
  padding: 13px 18px;
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 18px;
  align-items: center;
}
.summary-route {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.route-tag {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #8fd4b8;
}
.summary-route strong {
  font-size: 15.5px;
  color: #f7f7f2;
}
.route-4d {
  font-size: 13px;
  color: #acc4bb;
  line-height: 1.35;
}
.academic-disclaimer {
  font-size: 12px;
  line-height: 1.38;
  color: #b7ccc3;
  border-left: 2px solid #c68d4f;
  padding-left: 12px;
}
.closing-call {
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.015em;
  color: #f7f7f2;
  display: flex;
  align-items: center;
  gap: 12px;
}
.closing-call::before {
  content: '';
  width: 28px;
  height: 3px;
  background-color: #2e8062;
  display: inline-block;
}
</style>
