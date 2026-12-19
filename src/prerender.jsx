// Used only by scripts/prerender.mjs to write real HTML into the built pages.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import CaseStudy from './pages/CaseStudy.jsx'
import { brodm } from './data/brodm'
import { quizhub } from './data/quizhub'

const html = (page) => renderToString(<StrictMode>{page}</StrictMode>)

export const pages = [
  { path: '/', image: '/og/home.jpg', html: html(<App />) },
  { path: '/projects/brodm/', image: '/og/brodm.jpg', html: html(<CaseStudy project={brodm} next={quizhub} />) },
  { path: '/projects/quizhub/', image: '/og/quizhub.jpg', html: html(<CaseStudy project={quizhub} next={brodm} />) },
]
