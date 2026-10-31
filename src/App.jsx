import { useEffect } from 'react'
import { LazyMotion, MotionConfig } from 'framer-motion'
import { Route, Routes } from 'react-router-dom'
import useLenis from './lib/useLenis'
import ScrollManager from './lib/ScrollManager.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './Pages/Home/Components/Footer/Footer.jsx'
import Home from './Pages/Home/Home.jsx'
import About from './Pages/About/About.jsx'
import Services from './Pages/Services/Services.jsx'
import ServiceDetail from './Pages/Services/ServiceDetail.jsx'
import Conditions from './Pages/Conditions/Conditions.jsx'
import ConditionDetail from './Pages/Conditions/ConditionDetail.jsx'
import Articles from './Pages/Articles/Articles.jsx'
import ArticleDetail from './Pages/Articles/ArticleDetail.jsx'
import Contact from './Pages/Contact/Contact.jsx'
import NotFound from './Pages/NotFound/NotFound.jsx'

// Motion features load only after hydration finishes, so server and client markup match.
let markHydrated
const hydrated = new Promise((resolve) => {
  markHydrated = resolve
})
const loadFeatures = () => hydrated.then(() => import('./lib/motionFeatures.js')).then((mod) => mod.default)

function App() {
  useLenis()
  useEffect(() => {
    markHydrated()
  }, [])

  return (
    <LazyMotion features={loadFeatures}>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="skipLink">
          Skip to content
        </a>
        <ScrollManager />
        <Navbar />
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/conditions" element={<Conditions />} />
            <Route path="/conditions/:slug" element={<ConditionDetail />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/articles/:slug" element={<ArticleDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
