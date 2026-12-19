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

// Once the page itself is ready, fetch the remaining images so they are there before the visitor scrolls.
function loadRemainingImages() {
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
}

if (document.readyState === 'complete') loadRemainingImages();
else window.addEventListener('load', loadRemainingImages, { once: true });
