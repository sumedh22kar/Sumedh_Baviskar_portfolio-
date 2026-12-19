import CaseStudy from './pages/CaseStudy.jsx'
import { brodm } from './data/brodm'
import { quizhub } from './data/quizhub'
import { mount } from './mount.jsx'

mount(<CaseStudy project={quizhub} next={brodm} />)
