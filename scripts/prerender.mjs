import { readFile, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'
import { render } from '../.prerender/entry-server.js'

const output = new URL('../dist/index.html', import.meta.url)
const template = await readFile(output, 'utf8')
const { VITE_SITE_URL: siteUrl } = loadEnv('production', process.cwd())
const metadata = []

if (siteUrl) {
  const url = new URL(siteUrl)
  if (!['https:', 'http:'].includes(url.protocol)) {
    throw new Error('VITE_SITE_URL musí být adresa HTTP nebo HTTPS.')
  }

  const canonical = url.href.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  metadata.push(
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:url" content="${canonical}" />`,
  )
}

await writeFile(output, template
  .replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
  .replace('</head>', () => `${metadata.join('\n')}\n</head>`))
