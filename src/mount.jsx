import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/anek-latin/wdth.css'
import './index.css'

// The production build already contains the HTML, so React attaches to it.
// The dev server starts from an empty page.
export function mount(page) {
  const root = document.getElementById('root')
  const app = <StrictMode>{page}</StrictMode>
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
