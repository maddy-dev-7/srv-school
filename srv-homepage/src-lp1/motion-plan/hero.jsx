import { useReducedMotion } from 'motion/react'
import BlurText from '../components/blur-text'
import { AnimatedGradientText } from '../components/animated-gradient-text'
import { HeroImage } from '../components/motion-elements'
import { admissions } from '../content'

export function Hero() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="hero-wrap" aria-labelledby="hero-heading">
      <div className="hero">
        <HeroImage className="hero-image" src="/images/campus.webp" alt="" width="1810" height="797" fetchPriority="high" />
        <div className="hero-copy">
          <p className="eyebrow hero-location">Sivakasi, Tamil Nadu</p>
          <h1 id="hero-heading" aria-label="Education from Real Educators">
            Education from
            <span className="hero-serif" aria-hidden="true">
              {reducedMotion ? 'Real Educators' : <BlurText text="Real Educators" blur={5} distance={10} delay={65} stepDuration={0.24} />}
            </span>
          </h1>
          <p className="hero-description">Study arts and science, education, or hospitality at SRV Group of Institutions.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#programmes">Explore programmes <span aria-hidden="true">↓</span></a>
            <a className="button button-outline" href={admissions}>Apply online <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
      <a href={admissions} className="admission-strip">
        <span className="admission-strip-label">
          <AnimatedGradientText colorFrom="#f5c794" colorTo="#fff7e6">Admission notice 2026–27</AnimatedGradientText>
        </span>
        <span>View online application <span aria-hidden="true">↗</span></span>
      </a>
    </section>
  )
}


