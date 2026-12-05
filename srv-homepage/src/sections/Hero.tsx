import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { school, stages } from '../data'
import { Img, ease } from '../components/ui'

const lines = [
  <>Shape Your Future.</>,
  <>Discover Your <span className="serif">Potential.</span></>,
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.2])

  return (
    <section ref={ref} className="hero" id="top" aria-labelledby="hero-title">
      <motion.div className="hero-media" style={{ y, scale }}
        initial={{ clipPath: 'inset(0 0 100% 0)', scale: 1.15 }}
        animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
        transition={{ duration: 1.4, ease }}>
        <Img name="hero-assembly" alt="Aerial view of the Sri Raam Vidyalaya campus with students assembled on the grounds beside the school bus fleet" priority sizes="100vw" />
      </motion.div>

      <motion.div className="hero-badge" aria-hidden="true"
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
        transition={{ opacity: { delay: 1.3, duration: 0.6 }, scale: { delay: 1.3, duration: 0.6 }, y: { delay: 2, duration: 6, repeat: reduce ? 0 : Infinity, ease: 'easeInOut' } }}>
        <div><strong>CBSE</strong><span>Affiliation No.<br />{school.affiliation}</span></div>
      </motion.div>

      <motion.div className="hero-inner" style={{ opacity: fade }}>
        <div style={{ display: 'grid', gap: 28 }}>
          <motion.p className="hero-meta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7, ease }}>
            <b>Since {school.established}</b> {school.tagline}
          </motion.p>
          <h1 id="hero-title" className="display">
            {lines.map((l, i) => (
              <span className="line" key={i}>
                <motion.span initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: 0.6 + i * 0.14, duration: 1, ease }}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8, ease }}>
            Empowering the next generation through quality CBSE education, strong values and joyful, practical learning at Sri Raam Vidyalaya Public School, Mettur Dam.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.8, ease }}>
            <a className="btn btn-gold btn-lg" href="#stages">Explore Our School <ArrowRight aria-hidden="true" /></a>
            <a className="btn btn-glass btn-lg" href="#admissions">Apply Now</a>
          </motion.div>
          <motion.a href="#about" className="scroll-cue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
            <i aria-hidden="true" /> Scroll to discover
          </motion.a>
        </div>

        <motion.nav className="hero-stages" aria-label="School stages"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.9, ease }}>
          {stages.map(s => (
            <a key={s.id} className="hero-stage" href={`#stage-${s.id}`}>
              <span className="num">{s.index}</span>
              <span><strong>{s.title}</strong><small>{s.span}</small></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </motion.nav>
      </motion.div>
    </section>
  )
}
