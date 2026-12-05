import { ArrowRight, ArrowUpRight, Bus, FlaskConical, GraduationCap, HeartHandshake, Lightbulb, Users, type LucideIcon } from 'lucide-react'

const Icons: Record<string, LucideIcon> = { Bus, FlaskConical, GraduationCap, HeartHandshake, Lightbulb, Users }
import { motion } from 'motion/react'
import { facts, reasons, school, site, stages } from '../data'
import { Img, ImageReveal, Reveal, SectionHead, fadeUp, stagger } from '../components/ui'

/* ---------- 03 Institutional introduction ---------- */
export function Intro() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="frame intro-grid">
        <div className="intro-visual">
          <ImageReveal className="main">
            <Img name="kg-circle" alt="Kindergarten children playing a circle game at Sri Raam Vidyalaya" sizes="(min-width: 1024px) 45vw, 100vw" />
          </ImageReveal>
          <ImageReveal className="small" delay={0.25}>
            <Img name="campus-front" alt="Front elevation of the school building" sizes="(min-width: 1024px) 24vw, 52vw" style={{ objectPosition: '50% 40%' }} />
          </ImageReveal>
          <Reveal className="stamp" delay={0.5}><b>3 acres</b>amidst green fields</Reveal>
        </div>

        <div>
          <SectionHead id="about-title" eyebrow="Our story" title={<><span className="h-line">Building Futures</span> <span className="h-line"><span className="serif accent">Through</span> Education.</span></>} />
          <Reveal>
            <p className="lead" style={{ marginTop: -40 }}>
              Sri Raam Vidyalaya Public School (CBSE), Sri Raam Nagar, Pottaneri, was established in {school.established} and is run under the aegis of the {school.trust}. It sits on the outskirts of Mettur Dam in a quiet place called Sri Raam Nagar — amidst green fields, away from the pollution and noise of the town.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="motto">“{school.motto}”</blockquote>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="muted" style={{ margin: '0 0 28px', maxWidth: '58ch' }}>
              The campus has well-lit, airy classrooms, courtyards for indoor games and beautiful lawns, with science, social science, maths and computer labs. Construction continues as new buildings are added regularly.
            </p>
            <a className="link-arrow" href={`${site}/history.php`}>Explore more of our history <ArrowRight aria-hidden="true" /></a>
          </Reveal>
        </div>
      </div>
      <div className="frame">
        <motion.dl className="facts" aria-label="Sri Raam Vidyalaya at a glance" variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {facts.map(f => (
            <motion.div className="fact" key={f.label} variants={fadeUp}>
              <dt className="sr-only">{f.label}</dt>
              <dd style={{ margin: 0 }}>
                <strong>{f.value}{f.unit && <small>{f.unit}</small>}</strong>
                <span>{f.label}</span>
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}

/* ---------- 04 School stages ("institutions") ---------- */
export function Stages() {
  return (
    <section className="section stages curve-top" id="stages" aria-labelledby="stages-title">
      <div className="frame stages-layout">
        <div className="stages-aside">
          <SectionHead id="stages-title" light eyebrow="Academics"
            title={<>One School. Three Stages of <span className="serif" style={{ color: 'var(--gold-400)' }}>Growth.</span></>}
            intro="From the first day of kindergarten to the final year of secondary school, every stage is designed around how children learn best at that age." />
          <Reveal as="div" className="stages-index" delay={0.2}>
            {stages.map(s => (
              <a key={s.id} href={`#stage-${s.id}`}>
                <b>{s.index}</b><span>{s.title}<small>{s.span}</small></span><ArrowRight aria-hidden="true" />
              </a>
            ))}
          </Reveal>
        </div>
        <div className="stage-grid">
          {stages.map((s, i) => (
            <Reveal key={s.id} delay={i === 0 ? 0 : 0.05}>
              <a className="stage-card" id={`stage-${s.id}`} href={s.link}>
                <div className="bg"><Img name={s.image} alt={s.alt} sizes="(min-width: 1024px) 55vw, 100vw" /></div>
                <span className="idx">{s.index}</span>
                <span className="go" aria-hidden="true"><ArrowRight /></span>
                <div className="body">
                  <span className="span">{s.span}</span>
                  <h3>{s.title}</h3>
                  <p>{s.summary}</p>
                  {s.points.length > 0 && <ul>{s.points.map(p => <li key={p}>{p}</li>)}</ul>}
                  <span className="sr-only">Explore {s.title} on the school website</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 05 Why choose ---------- */
export function WhyChoose() {
  return (
    <section className="section" id="why" aria-labelledby="why-title">
      <div className="frame">
        <SectionHead id="why-title" split eyebrow="Why Sri Raam Vidyalaya"
          title={<>Education That Goes <span className="serif accent">Beyond</span> Classrooms.</>}
          intro="We lay equal emphasis on academics, co-curricular activities and skill development — while staying committed to every child’s physical and emotional safety." />
        <motion.div className="why-grid" variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }}>
          {reasons.map((r, i) => {
            const Icon = Icons[r.icon]
            return (
              <motion.article className="why-card" key={r.title} variants={fadeUp}>
                <span className="n" aria-hidden="true">0{i + 1}</span>
                <span className="icon"><Icon aria-hidden="true" /></span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </motion.article>
            )
          })}
        </motion.div>
        <Reveal className="explorer-cta" delay={0.1}>
          <p>Meet the people behind every lesson.<span>Detailed qualifications and experience of our teaching faculty for 2026–27.</span></p>
          <a className="btn btn-gold" href={`${site}/teaching.php`}>View teaching faculty <ArrowUpRight aria-hidden="true" /></a>
        </Reveal>
      </div>
    </section>
  )
}
