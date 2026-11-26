import { createServer } from 'node:http'
import { readFileSync, existsSync, mkdirSync, statSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { chromium } from 'playwright-chromium'

const PORT = 4192
const BASE_URL = `http://127.0.0.1:${PORT}`
const DIST_DIR = resolve(process.cwd(), 'dist')
const SCREENSHOT_DIR = resolve(process.cwd(), 'screenshots-check')
const TOTAL_SLIDES = 15

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.json': 'application/json; charset=utf-8',
}

function startStaticSpaServer(port) {
  return new Promise((resolveServer) => {
    const server = createServer((req, res) => {
      const cleanPath = (req.url || '/').split('?')[0]
      let target = join(DIST_DIR, cleanPath)
      if (!existsSync(target) || statSync(target).isDirectory()) {
        target = join(DIST_DIR, 'index.html')
      }
      const ext = extname(target).toLowerCase()
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      })
      res.end(readFileSync(target))
    })
    server.listen(port, '127.0.0.1', () => resolveServer(server))
  })
}

function findLocalBrowserExecutable() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ]
  for (const p of candidates) {
    if (existsSync(p)) return p
  }
  return undefined
}

async function main() {
  mkdirSync(SCREENSHOT_DIR, { recursive: true })
  const server = await startStaticSpaServer(PORT)

  try {
    const executablePath = findLocalBrowserExecutable()
    const browser = await chromium.launch({
      headless: true,
      ...(executablePath ? { executablePath } : {}),
    })

    const report = []

    for (const viewport of [
      { name: '1920x1080', width: 1920, height: 1080 },
      { name: '1366x768', width: 1366, height: 768 },
    ]) {
      const context = await browser.newContext({
        viewport,
        reducedMotion: 'reduce',
      })
      const page = await context.newPage()

      for (let slideNo = 1; slideNo <= TOTAL_SLIDES; slideNo++) {
        await page.goto(`${BASE_URL}/#/${slideNo}`, { waitUntil: 'networkidle' })
        const slideLocator = page.locator(`.slidev-page-${slideNo} .slidev-layout`)
        await slideLocator.waitFor({ state: 'visible', timeout: 10000 })
        await page.waitForFunction(
          (num) => {
            const pageEl = document.querySelector(`.slidev-page-${num}`)
            if (!pageEl) return false
            const style = window.getComputedStyle(pageEl)
            return style.display !== 'none' && parseFloat(style.opacity || '1') >= 0.99
          },
          slideNo,
          { timeout: 10000 },
        )
        await page.waitForTimeout(120)

        const metrics = await page.evaluate((num) => {
          const activeSlide = document.querySelector(`.slidev-page-${num} .slidev-layout`)
          if (!activeSlide) return { found: false }
          return {
            found: true,
            scrollHeight: Math.round(activeSlide.scrollHeight),
            clientHeight: Math.round(activeSlide.clientHeight),
            scrollWidth: Math.round(activeSlide.scrollWidth),
            clientWidth: Math.round(activeSlide.clientWidth),
            overflowY: Math.round(activeSlide.scrollHeight - activeSlide.clientHeight),
            overflowX: Math.round(activeSlide.scrollWidth - activeSlide.clientWidth),
            heading: activeSlide.querySelector('h1')?.textContent?.trim() ?? '',
          }
        }, slideNo)

        await page.screenshot({
          path: resolve(
            SCREENSHOT_DIR,
            `slide-${String(slideNo).padStart(2, '0')}-${viewport.name}.png`,
          ),
        })

        report.push({ viewport: viewport.name, slideNo, ...metrics })
      }

      // Testa interações funcionais completas em 1366x768
      if (viewport.name === '1366x768') {
        // 1. Slide 3: BusinessFlow (100% da comissão)
        await page.goto(`${BASE_URL}/#/3`, { waitUntil: 'networkidle' })
        await page.locator('.slidev-page-3 .slidev-layout').waitFor({ state: 'visible' })
        await page
          .locator('.slidev-page-3')
          .getByRole('tab', { name: /Etapa 6/ })
          .click()
        const flowText = await page.locator('.slidev-page-3 .step-detail').textContent()
        if (!flowText?.includes('100%')) {
          throw new Error('Falha na interação do BusinessFlow (Slide 3)')
        }

        // 2. Slide 4: ReferralEconomics (R$ 12,00 Acessibilize 100%)
        await page.goto(`${BASE_URL}/#/4`, { waitUntil: 'networkidle' })
        await page.locator('.slidev-page-4 .slidev-layout').waitFor({ state: 'visible' })
        const refText = await page.locator('.slidev-page-4 .ledger-panel').textContent()
        if (!refText?.includes('R$ 12,00') || !refText?.includes('R$ 108,00')) {
          throw new Error(`Falha nos valores iniciais do ReferralEconomics: ${refText}`)
        }

        // 3. Slide 5: CommissionScaleSim (10.000 comissões -> R$ 120.000/mês)
        await page.goto(`${BASE_URL}/#/5`, { waitUntil: 'networkidle' })
        await page.locator('.slidev-page-5 .slidev-layout').waitFor({ state: 'visible' })
        const simText = await page.locator('.slidev-page-5 .sim-results').textContent()
        if (!simText?.includes('R$ 120.000') || !simText?.includes('R$ 1.440.000/ano')) {
          throw new Error(`Falha nos valores do CommissionScaleSim (Slide 5): ${simText}`)
        }
        await page
          .locator('.slidev-page-5')
          .getByRole('button', { name: '20.000/mês' })
          .click()
        const sim20k = await page.locator('.slidev-page-5 .sim-results').textContent()
        if (!sim20k?.includes('R$ 240.000')) {
          throw new Error('Falha ao alternar lote para 20.000/mês em CommissionScaleSim (Slide 5)')
        }

        // 4. Slide 6: ImpactCanvas 11 blocos
        await page.goto(`${BASE_URL}/#/6`, { waitUntil: 'networkidle' })
        await page.locator('.slidev-page-6 .slidev-layout').waitFor({ state: 'visible' })
        await page
          .locator('.slidev-page-6')
          .getByRole('button', { name: 'Bloco Fontes de Receita' })
          .click()
        const canvasText = await page.locator('.slidev-page-6 .canvas-inspector').textContent()
        if (!canvasText?.includes('R$ 29,90') || !canvasText?.includes('100%')) {
          throw new Error('Falha na interação do ImpactCanvas (Slide 6)')
        }

        // 5. Slide 11: 5W2H com valores concretos em R$
        await page.goto(`${BASE_URL}/#/11`, { waitUntil: 'networkidle' })
        await page.locator('.slidev-page-11 .slidev-layout').waitFor({ state: 'visible' })
        await page
          .locator('.slidev-page-11')
          .getByRole('tab', { name: /Expandir para Nordeste/ })
          .click()
        const planText = await page.locator('.slidev-page-11 .w2h-detail').textContent()
        if (!planText?.includes('R$ 160.000')) {
          throw new Error(`Falha na interação do ActionPlan 5W2H (Slide 11): ${planText}`)
        }

        // 6. Slide 13 (Seção 12): RevenueMix em Base Moderada (R$ 511.560/mês -> R$ 6.138.720/ano)
        await page.goto(`${BASE_URL}/#/13`, { waitUntil: 'networkidle' })
        await page.locator('.slidev-page-13 .slidev-layout').waitFor({ state: 'visible' })
        const revMixText = await page.locator('.slidev-page-13 .revmix-root').textContent()
        if (!revMixText?.includes('R$ 511.560') || !revMixText?.includes('R$ 6.138.720')) {
          throw new Error(`Falha na Base Moderada do RevenueMix (Slide 13): ${revMixText}`)
        }

        // 7. Slide 14 (Seção 13): Evolução 2027, 2028 e 2029 por cenário
        await page.goto(`${BASE_URL}/#/14`, { waitUntil: 'networkidle' })
        await page.locator('.slidev-page-14 .slidev-layout').waitFor({ state: 'visible' })
        const modTrajText = await page.locator('.slidev-page-14 .trajectory-board').textContent()
        if (
          !modTrajText?.includes('2027') ||
          !modTrajText?.includes('2028') ||
          !modTrajText?.includes('2029') ||
          !modTrajText?.includes('−R$ 279.600')
        ) {
          throw new Error(
            `Falha na trajetória Moderada 2027-2029 (Slide 14). Texto: ${modTrajText}`,
          )
        }
        await page
          .locator('.slidev-page-14')
          .getByRole('tab', { name: /Conservador/ })
          .click()
        const scenText = await page.locator('.slidev-page-14 .trajectory-board').textContent()
        if (!scenText?.includes('R$ 331.200')) {
          throw new Error(
            `Falha na interação do FinancialScenario Conservador (Slide 14). Texto: ${scenText}`,
          )
        }
      }

      await context.close()
    }

    await browser.close()

    const overflows = report.filter((r) => !r.found || r.overflowY > 2 || r.overflowX > 2)
    console.log(
      JSON.stringify(
        {
          totalChecked: report.length,
          overflowCount: overflows.length,
          overflows,
        },
        null,
        2,
      ),
    )
    if (overflows.length > 0) {
      process.exitCode = 1
    }
  } finally {
    server.close()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
