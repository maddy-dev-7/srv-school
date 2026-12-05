import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Intro, Stages, WhyChoose } from './sections/Story'
import { Programmes } from './sections/Programmes'
import { CampusLife, Development, Facilities, Leadership, Recognition, VisionMission } from './sections/People'
import { Admissions, Gallery, News } from './sections/Engage'
import { Contact, Floaters, Footer } from './sections/Contact'
import './styles.css'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Intro />
        <Stages />
        <WhyChoose />
        <Programmes />
        <Leadership />
        <VisionMission />
        <CampusLife />
        <Facilities />
        <Recognition />
        <Development />
        <Admissions />
        <News />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <Floaters />
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
