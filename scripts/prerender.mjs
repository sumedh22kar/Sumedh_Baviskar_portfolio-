// Runs after `vite build`. Puts the page content into each HTML file, and adds
// link preview tags once siteUrl is set in site.config.json.
import { readFile, writeFile } from 'node:fs/promises'
import { pages } from '../node_modules/.prerender/prerender.js'

const { siteUrl } = JSON.parse(await readFile('site.config.json', 'utf8'))
const base = siteUrl.replace(/\/$/, '')

for (const { path, image, html } of pages) {
  const file = `dist${path}index.html`
  let page = await readFile(file, 'utf8')
  const empty = '<div id="root"></div>'
  if (!page.includes(empty)) throw new Error(`No empty root element in ${file}`)
  page = page.replace(empty, () => `<div id="root">${html}</div>`)

  if (base) {
    const tags = [
      `<link rel="canonical" href="${base}${path}" />`,
      `<meta property="og:url" content="${base}${path}" />`,
      `<meta property="og:image" content="${base}${image}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta name="twitter:card" content="summary_large_image" />',
    ]
    page = page.replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
  }
  await writeFile(file, page)
}

console.log(`Pre-rendered ${pages.length} pages`)
if (!base) console.log('Link preview images are off: set siteUrl in site.config.json to your live address.')
