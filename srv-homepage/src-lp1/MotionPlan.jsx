import { Hero } from './motion-plan/hero'
import { Institutions } from './motion-plan/institutions'
import { Programmes } from './motion-plan/programmes'
import { Trust } from './motion-plan/trust'
import { Admissions } from './motion-plan/admissions'
import { Facilities } from './motion-plan/facilities'
import { Faq } from './motion-plan/faq'

export default function MotionPlan() {
  return (
    <main id="main">
      <Hero />
      <Institutions />
      <Programmes />
      <Facilities />
      <Trust />
      <Faq />
      <Admissions />
    </main>
  )
}

