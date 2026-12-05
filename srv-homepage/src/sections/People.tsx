import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Award, BookOpenCheck, Bus, ChevronRight, FileText, Hammer, HandHeart, Handshake, HeartHandshake, Landmark, Scale, ShieldCheck, Sparkles, Trees, Users, type LucideIcon } from 'lucide-react'
import { disclosures, facilities, indianValues, leaders, mandatoryPage, mission, school, site, values, vision } from '../data'
import { Img, ImageReveal, Reveal, SectionHead } from '../components/ui'
import { Lightbox } from '../components/Lightbox'

const valueIcons: Record<string, LucideIcon> = {
  Teamwork: Users, Empathy: HeartHandshake, Honesty: ShieldCheck, 'Hard work': Hammer,
  Secularism: Landmark, Tolerance: Handshake, 'Equal opportunity to all': Scale, 'Respect towards elders': HandHeart,
}

/* ---------- 07 Leadership ---------- */
export function Leadership() {
  const { chairman, principal } = leaders
  return (
    <section className="section" id="leadership" aria-labelledby="lead-title">
      <div className="frame">
        <SectionHead id="lead-title" split eyebrow="Leadership"
          title={<>Leadership with a Vision for <span className="serif accent">Education.</span></>}
          intro="A modest beginning in 2014, a growing campus today — guided by leaders who believe every child deserves to discover their inner potential." />
        <div className="leaders">
          <article className="leader">
            <div className="leader-photo">
              <ImageReveal className="frame-img"><Img name="chairman" alt={`Chairman of ${school.name}`} sizes="(min-width: 960px) 45vw, 100vw" /></ImageReveal>
            </div>
            <Reveal>
              <span className="role">From the {chairman.role}’s desk</span>
              <h3>A journey with miles to go.</h3>
              <p className="qual">{school.trust}</p>
              <blockquote>In the middle of difficulty lies opportunity.</blockquote>
              {chairman.message.map(m => <p key={m.slice(0, 20)}>{m}</p>)}
              <a className="link-arrow up" href={chairman.link}>Read the Chairman’s note <ArrowUpRight aria-hidden="true" /></a>
            </Reveal>
          </article>
          <article className="leader flip">
            <div className="leader-photo">
              <ImageReveal className="frame-img"><Img name="principal" alt={`${principal.name}, Principal of ${school.name}`} sizes="(min-width: 960px) 45vw, 100vw" /></ImageReveal>
            </div>
            <Reveal>
              <span className="role">{principal.role}</span>
              <h3>{principal.name}</h3>
              <p className="qual">{principal.qualification}</p>
              <span className="award-chip"><Award aria-hidden="true" />The Best Principal Award · FAP State Awards 2024</span>
              <blockquote>{principal.quote}</blockquote>
              <p>{principal.message}</p>
              <a className="link-arrow up" href={principal.link}>Read the Principal’s note <ArrowUpRight aria-hidden="true" /></a>
            </Reveal>
          </article>
        </div>
      </div>
    </section>
  )
}

/* ---------- 08 Vision & mission ---------- */
export function VisionMission() {
  return (
    <section className="section" id="vision" aria-labelledby="vm-title" style={{ paddingTop: 0 }}>
      <div className="frame">
        <SectionHead id="vm-title" eyebrow="Vision & mission" title={<>Our Vision. Our <span className="serif accent">Purpose.</span></>} />
        <div className="vm">
          <Reveal className="vm-panel vision">
            <div className="bg"><Img name="campus-gate" alt="" sizes="50vw" /></div>
            <span className="label">Vision</span>
            <h3><span>Every child,</span> <span>full potential.</span></h3>
            <p>{vision}</p>
          </Reveal>
          <Reveal className="vm-panel mission" delay={0.12}>
            <span className="label">Mission</span>
            <h3><span>Skills for</span> <span>lifelong success.</span></h3>
            <p>{mission}</p>
          </Reveal>
        </div>
        <div className="values-row">
          {[
            { title: 'Core values', note: 'What we practise every day', list: values, tone: 'navy' },
            { title: 'Indian values', note: 'The heritage we pass on', list: indianValues, tone: 'gold' },
          ].map((g, gi) => (
            <Reveal key={g.title} className={'values-card ' + g.tone} delay={0.1 + gi * 0.1}>
              <header><h4>{g.title}</h4><small>{g.note}</small></header>
              <ul>
                {g.list.map(v => {
                  const Icon = valueIcons[v] ?? Sparkles
                  return <li key={v}><span className="vi"><Icon aria-hidden="true" /></span>{v}</li>
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 09 Campus life ---------- */
const life = [
  { src: 'mud-play', label: 'Mud Day', text: 'Outdoor play on our annual Mud Day' },
  { src: 'tour-temple', label: 'School tours', text: 'Learning on the road with classmates' },
  { src: 'red-balloons', label: 'Red Day', text: 'Kindergarten colour-theme celebrations' },
  { src: 'celebrate-xmas', label: 'Celebrations', text: 'Festivals that bring traditions together' },
  { src: 'event-stage', label: 'Annual events', text: 'Stage performances by our students' },
  { src: 'kg-science', label: 'Activity learning', text: 'Little scientists in the making' },
  { src: 'tour-lunch', label: 'Tours', text: 'Sharing meals, building friendships' },
  { src: 'mud-garden', label: 'Gardening', text: 'Hands in the soil, minds outdoors' },
]
export function CampusLife() {
  const [open, setOpen] = useState<number | null>(null)
  const photos = life.map(l => ({ src: l.src, alt: l.text, category: l.label as never, w: 0, h: 0 }))
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [dist, setDist] = useState(0) // horizontal travel in px; 0 = not pinned (mobile / reduced motion)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const measure = () => {
      const t = trackRef.current
      if (!t || !mq.matches || reduce) return setDist(0)
      setDist(Math.max(0, t.scrollWidth - window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    mq.addEventListener('change', measure)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); mq.removeEventListener('change', measure); window.removeEventListener('resize', measure) }
  }, [reduce])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, v => -v * dist)
  const pinned = dist > 0

  return (
    <section ref={sectionRef} className={'life curve-top' + (pinned ? ' is-pinned' : '')} id="campus-life" aria-labelledby="life-title"
      style={pinned ? { height: `calc(100svh + ${dist}px)` } : undefined}>
      <div className="life-sticky">
        <div className="frame life-head">
          <SectionHead id="life-title" split eyebrow="Campus life"
            title={<>Life Beyond the <span className="serif accent">Classroom.</span></>}
            intro="Celebrations, tours, colour days and play — the moments that make school a place children love to come back to." />
        </div>
        <div className="life-viewport">
          <motion.div ref={trackRef} className="life-track" style={pinned ? { x } : undefined}>
            <div className="life-quote">
              <span className="q" aria-hidden="true">“</span>
              <p>Celebrations bring students closer to each other’s traditions, building respect and understanding.</p>
              <span className="by">Functions & celebrations at SRV</span>
              <span className="hint" aria-hidden="true">{pinned ? 'Scroll to explore' : 'Swipe to explore'} <ArrowRight /></span>
            </div>
            {life.map((l, i) => (
              <button key={l.src} className={'tile ' + (i % 3 === 1 ? 'tall' : 'wide')} onClick={() => setOpen(i)} aria-label={`Open photo: ${l.text}`}>
                <figure>
                  <Img name={l.src} alt={l.text} sizes="(min-width: 1024px) 40vw, 80vw" />
                  <figcaption><b>{String(i + 1).padStart(2, '0')}</b><small>{l.label}</small>{l.text}</figcaption>
                </figure>
              </button>
            ))}
          </motion.div>
        </div>
        {pinned && (
          <div className="frame life-progress" aria-hidden="true">
            <motion.span style={{ scaleX: scrollYProgress }} />
          </div>
        )}
      </div>
      <Lightbox photos={photos} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </section>
  )
}

/* ---------- 10 Facilities ---------- */
export function Facilities() {
  const [active, setActive] = useState(0)
  const f = facilities[active]
  return (
    <section className="section" id="facilities" aria-labelledby="fac-title">
      <div className="frame">
        <SectionHead id="fac-title" split eyebrow="Facilities"
          title={<>An Environment to Learn, Explore and <span className="serif accent">Grow.</span></>}
          intro="Smart classrooms, well-equipped labs and spaces for creativity — scientifically planned and designed around the needs of children." />
        <div className="fac-layout">
          <ul className="fac-list">
            {facilities.map((x, i) => (
              <li key={x.title} className="fac-item" data-active={i === active}>
                <button aria-expanded={i === active} aria-controls={`fac-${i}`} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                  <span className="n">0{i + 1}</span>
                  <span className="t">{x.title}</span>
                  <ChevronRight aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {i === active && (
                    <motion.div id={`fac-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} style={{ overflow: 'hidden' }}>
                      <div className="desc">
                        <p style={{ margin: 0 }}>{x.text}</p>
                        <a className="link-arrow up" href={x.link}>See {x.title.toLowerCase()} <ArrowUpRight aria-hidden="true" /></a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
          <div className="fac-stage" aria-live="polite">
            <AnimatePresence mode="popLayout">
              {f.images.map((src, i) => (
                <motion.figure key={src} initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}>
                  <Img name={src} alt={`${f.title} at Sri Raam Vidyalaya`} />
                </motion.figure>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <div className="fac-extras">
          {[
            { Icon: Bus, title: 'Transport', text: 'A fleet of buses with GPRS tracking keeps parents informed, manned by trained drivers and assistants.' },
            { Icon: Trees, title: 'Sports & play', text: 'Indoor games such as chess, carrom and table tennis, outdoor play, and an exclusive children’s play area.' },
            { Icon: BookOpenCheck, title: 'Creative studios', text: 'Spaces for art and craft, dance, music, drama and yoga, plus a mini auditorium and a spacious dining hall.' },
          ].map(({ Icon, title, text }, i) => (
            <Reveal key={title} className="fac-extra" delay={i * 0.08}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 11 Accreditation & recognition ---------- */
export function Recognition() {
  return (
    <section className="section recog" id="recognition" aria-labelledby="recog-title">
      <div className="frame">
        <SectionHead id="recog-title" split eyebrow="Accreditation & recognition"
          title={<><span className="h-line">Recognised for Academic</span> <span className="serif accent">Commitment.</span></>}
          intro="Affiliated with the Central Board of Secondary Education, New Delhi — with our mandatory public disclosures openly available to every parent." />
        <div className="recog-grid">
          <Reveal className="cbse-card">
            <ShieldCheck className="seal" aria-hidden="true" />
            <div className="no"><small>CBSE affiliation number</small>{school.affiliation}</div>
            <p>{school.name} is affiliated with the Central Board of Secondary Education (CBSE), New Delhi, and follows the NCERT curriculum from Grade VI.</p>
            <a className="btn btn-navy" href={mandatoryPage} style={{ alignSelf: 'flex-start' }}>CBSE mandatory public disclosure <ArrowUpRight aria-hidden="true" /></a>
          </Reveal>
          <Reveal className="award-card" delay={0.1}>
            <Img name="event-award-cert" alt="The Best Principal Award certificate from the FAP State Awards 2024" sizes="(min-width: 1024px) 40vw, 100vw" />
            <div>
              <span className="eyebrow light">FAP State Awards 2024</span>
              <h3>The Best Principal Award</h3>
              <p>Presented to Dr. Rema Gineesh of Sri Raam Vidyalaya Public School for innovative administrative strategies.</p>
            </div>
          </Reveal>
        </div>
        <Reveal className="doc-strip" delay={0.1}>
          <header>
            <h3>Public disclosure documents</h3>
            <a className="link-arrow up" href={mandatoryPage}>All documents <ArrowUpRight aria-hidden="true" /></a>
          </header>
          <div className="doc-links">
            {disclosures.map(d => (
              <a key={d.title} href={d.href} target="_blank" rel="noopener"><FileText aria-hidden="true" />{d.title}<span className="sr-only"> (PDF, opens in new tab)</span></a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- 12 Student development ---------- */
export function Development() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-6%', '6%'])
  return (
    <section className="section" id="development" aria-labelledby="dev-title">
      <div className="frame">
        <SectionHead id="dev-title" split eyebrow="Student development"
          title={<>Preparing Students for <span className="serif accent">Tomorrow.</span></>}
          intro="Competitions within and between our four house teams encourage every child to participate, and our students represent the school at district, state and national levels." />
        <div className="dev-grid" ref={ref}>
          <Reveal className="dev-photo dev-a">
            <motion.div style={{ y, position: 'absolute', inset: '-8% 0' }}><Img name="sports-prize" alt="Students receiving prizes at the annual sports day" sizes="(min-width: 1024px) 40vw, 100vw" /></motion.div>
            <figcaption><b>Annual Day & Sports</b>Celebrating achievement on stage</figcaption>
          </Reveal>
          <Reveal className="dev-card navy dev-b" delay={0.05}>
            <span className="k">Olympiads</span>
            <h3>Nurturing future scientists & thinkers</h3>
            <div className="chips"><span>IMO</span><span>IEO</span><span>NSO</span><span>IGKO</span></div>
          </Reveal>
          <Reveal className="dev-photo dev-c" delay={0.1}>
            <Img name="sports-medal" alt="Medal-winning students with their coaches" sizes="(min-width: 1024px) 25vw, 100vw" />
            <figcaption><b>Sports & martial arts</b>Taekwondo, karate, silambam and more</figcaption>
          </Reveal>
          <Reveal className="dev-card dev-d" delay={0.1}>
            <span className="k">Clubs</span>
            <h3>Every interest has a home</h3>
            <div className="chips"><span>Farmers</span><span>Cookery</span><span>Literary</span><span>Integrated Eco</span></div>
          </Reveal>
          <Reveal className="dev-card dev-e" delay={0.05}>
            <span className="k">Career guidance</span>
            <h3>Informed choices for the future</h3>
            <p>Experts guide secondary students on the present scenario to help them shape their future and career.</p>
          </Reveal>
          <Reveal className="dev-card dev-f" delay={0.1}>
            <span className="k">Beyond the syllabus</span>
            <h3>Practical, activity-based learning</h3>
            <p>Activity-based learning connects students with real-world problems; action-based assessment prepares them for life outside the classroom.</p>
            <div className="chips"><span>Yoga</span><span>Skating</span><span>Chess</span><span>Archery</span><span>Dance</span><span>Soft tennis</span></div>
            <a className="link-arrow up" href={`${site}/extra-curricular-activities.php`} style={{ marginTop: 'auto' }}>All activities <ArrowUpRight aria-hidden="true" /></a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

