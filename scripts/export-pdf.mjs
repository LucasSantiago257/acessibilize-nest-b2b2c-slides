import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { chromium } from 'playwright-chromium'
import { PDFDocument } from 'pdf-lib'

const PORT = 4195
const BASE_URL = `http://127.0.0.1:${PORT}`
const DIST_DIR = resolve(process.cwd(), 'dist')
const OUTPUT_PDF = resolve(process.cwd(), 'acessibilize-uc-nest-entrega2-contingencia.pdf')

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
  if (!existsSync(join(DIST_DIR, 'index.html'))) {
    throw new Error('Execute `npm run build` antes de exportar o PDF de contingência.')
  }

  const server = await startStaticSpaServer(PORT)
  try {
    const executablePath = findLocalBrowserExecutable()
    const browser = await chromium.launch({
      headless: true,
      ...(executablePath ? { executablePath } : {}),
    })

    const context = await browser.newContext({
      viewport: { width: 1366, height: 768 },
      reducedMotion: 'reduce',
    })
    const page = await context.newPage()
    await page.emulateMedia({ media: 'screen' })

    const mergedPdf = await PDFDocument.create()

    for (let slideNo = 1; slideNo <= 15; slideNo++) {
      await page.goto(`${BASE_URL}/#/${slideNo}`, { waitUntil: 'networkidle' })
      await page
        .locator(`.slidev-page-${slideNo} .slidev-layout`)
        .waitFor({ state: 'visible', timeout: 10000 })
      await page.waitForFunction(
        (num) => {
          const el = document.querySelector(`.slidev-page-${num}`)
          if (!el) return false
          const st = window.getComputedStyle(el)
          return st.display !== 'none' && parseFloat(st.opacity || '1') >= 0.99
        },
        slideNo,
        { timeout: 10000 },
      )
      await page.waitForTimeout(150)

      const singlePageBytes = await page.pdf({
        width: '1366px',
        height: '768px',
        printBackground: true,
        margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
      })

      const singleDoc = await PDFDocument.load(singlePageBytes)
      const [copiedPage] = await mergedPdf.copyPages(singleDoc, [0])
      mergedPdf.addPage(copiedPage)
    }

    await browser.close()
    const finalBytes = await mergedPdf.save()
    writeFileSync(OUTPUT_PDF, finalBytes)
    console.log(`PDF de contingência gerado com sucesso (${mergedPdf.getPageCount()} páginas): ${OUTPUT_PDF}`)
  } finally {
    server.close()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
