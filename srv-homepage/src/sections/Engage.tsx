import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, ChevronUp, Phone } from 'lucide-react'
import { calendar, calendarPdf, gallery, news, school, site, type GalleryCategory } from '../data'
import { Img, Reveal, SectionHead, sizes as dims } from '../components/ui'
import { Lightbox } from '../components/Lightbox'


/* ---------- 13 Admissions CTA ---------- */
export function Admissions() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%'])
  const steps = [
    { t: 'Visit or call', d: 'You are welcome to visit the school with or without your child, by prior appointment.' },
    { t: 'Collect the form', d: 'The application form and prospectus are available at the school office.' },
    { t: 'Friendly interaction', d: 'A pleasant, unthreatening conversation about your child’s learning and interests.' },
    { t: 'Confirm the place', d: 'Pay the admission fee within two weeks of the offer and lodge the transfer certificate.' },
  ]
  return (
    <section ref={ref} className="admit" id="admissions" aria-labelledby="admit-title">
      <motion.div className="bg" style={{ y }}><Img name="campus-gate" alt="" sizes="100vw" /></motion.div>
      <div className="frame">
        <Reveal><span className="eyebrow light">Admissions open · Nursery onwards</span></Reveal>
        <Reveal delay={0.05}><h2 id="admit-title" className="h2" style={{ marginTop: 20 }}>Your Journey to Success <span className="serif">Starts Here.</span></h2></Reveal>
        <Reveal delay={0.1}><p className="lead">Explore opportunities, discover your interests and take the first step towards your future with Sri Raam Vidyalaya Public School. Parents may register at any time during the year.</p></Reveal>
        <Reveal delay={0.15} className="admit-actions">
          <a className="btn btn-gold btn-lg" href="#enquiry" onClick={() => sessionStorage.setItem('srv-enquiry', 'admission')}>Apply Now <ArrowRight aria-hidden="true" /></a>
          <a className="btn btn-glass btn-lg" href="#programmes">Explore Programmes</a>
          <a className="btn btn-glass btn-lg" href={school.phones[0].href}><Phone aria-hidden="true" /> Admission Enquiry</a>
        </Reveal>
        <Reveal delay={0.2} className="admit-steps">
          {steps.map((s, i) => (
            <div key={s.t}><b>STEP 0{i + 1}</b><strong>{s.t}</strong><p>{s.d}</p></div>
          ))}
        </Reveal>
        <Reveal delay={0.25}>
          <p style={{ marginTop: 20, fontSize: 14, color: 'rgb(255 255 255 / 70%)' }}>
            Documents: 2 passport-size photographs, original transfer certificate, copy of the last progress report and a copy of the birth certificate. <a href={`${site}/admission.php`} style={{ color: 'var(--gold-400)', fontWeight: 600 }}>Full admission procedure ↗</a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- 14 News & events ---------- */
const fmt = (iso: string) => new Date(iso + 'T00:00:00')
export function News() {
  const [feature, ...rest] = news
  const upcoming = useMemo(() => {
    const today = new Date(); today.setHours(0, 0, 0, 0)
    const future = calendar.filter(e => fmt(e.end ?? e.date) >= today)
    return (future.length ? future : calendar.slice(-6)).slice(0, 6)
  }, [])
  return (
    <section className="section" id="news" aria-labelledby="news-title">
      <div className="frame">
        <SectionHead id="news-title" split eyebrow="News & events"
          title={<>What’s Happening at <span className="serif accent">SRV.</span></>}
          intro="Achievements, competitions and the dates that matter this academic year." />
        <div className="news-grid">
          <Reveal as="article" className="news-feature">
            <div className="img"><Img name={feature.image} alt={feature.alt} sizes="(min-width: 1024px) 55vw, 100vw" /></div>
            <div className="body">
              <div className="news-meta"><b>{feature.tag}</b><time>{feature.date}</time></div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <a className="link-arrow" href="#recognition">Read more <ArrowRight aria-hidden="true" /></a>
            </div>
          </Reveal>
          <div className="news-list">
            {rest.map((n, i) => (
              <Reveal as="article" key={n.title} className="news-item" delay={i * 0.08}>
                <div className="img"><Img name={n.image} alt={n.alt} sizes="150px" /></div>
                <div>
                  <div className="news-meta"><b>{n.tag}</b><time>{n.date}</time></div>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="calendar" delay={0.1}>
          <header>
            <h3>Coming up on the academic calendar<span>Academic Year 2026–27 · KG to Grade IX</span></h3>
            <a className="btn btn-gold btn-sm" href={calendarPdf} target="_blank" rel="noopener"><CalendarDays aria-hidden="true" /> Full calendar (PDF)</a>
          </header>
          <ol className="cal-list">
            {upcoming.map(e => {
              const d = fmt(e.date)
              return (
                <li key={e.date + e.title}>
                  <time className="cal-date" dateTime={e.date}>
                    <b>{d.getDate()}</b><small>{d.toLocaleString('en-IN', { month: 'short' })}</small>
                  </time>
                  <span><strong>{e.title}</strong><span className={'cal-kind ' + e.kind}>{e.kind}{e.end ? ` · until ${fmt(e.end).getDate()} ${fmt(e.end).toLocaleString('en-IN', { month: 'short' })}` : ''}</span></span>
                </li>
              )
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- 15 Gallery ---------- */
const cats: ('All' | GalleryCategory)[] = ['All', 'Campus', 'Celebrations', 'Sports', 'Tours', 'Mud Day', 'Red & Yellow Day', 'Events']
const shape = (i: number, w: number, h: number) => {
  if (i % 7 === 0) return 'big'
  if (h > w * 1.2) return 'tall'
  if (w > h * 2 || i % 5 === 3) return 'wide'
  return ''
}
const GALLERY_PREVIEW = 10

/* Gap-free gallery grid: .g-grid uses `grid-auto-flow: dense` with 2 / 4 / 6 columns
   (see styles.css). Simulate that packing and, if the last row would have holes,
   re-size up to the last four tiles (fewest changes) so every row is full. */
const tileSize: Record<string, [number, number]> = { '': [1, 1], wide: [2, 1], tall: [1, 2], big: [2, 2] }
const tileShapes = Object.keys(tileSize)

function gridHoles(shapes: string[], cols: number) {
  const taken: boolean[][] = []
  const free = (r: number, c: number, w: number, h: number) => {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (taken[r + y]?.[c + x]) return false
    return true
  }
  let cells = 0
  for (const s of shapes) {
    const [sw, h] = tileSize[s]
    const w = Math.min(sw, cols)
    cells += w * h
    place: for (let r = 0; ; r++) for (let c = 0; c + w <= cols; c++) if (free(r, c, w, h)) {
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) (taken[r + y] ??= [])[c + x] = true
      break place
    }
  }
  return taken.length * cols - cells
}

function fillGrid(shapes: string[], cols: number) {
  if (gridHoles(shapes, cols) === 0) return shapes
  const tail = Array.from({ length: Math.min(4, shapes.length) }, (_, j) => shapes.length - 1 - j)
  let best = shapes
  let bestChanges = Infinity
  const tryShapes = (d: number, cur: string[]) => {
    if (d === tail.length) {
      const changes = cur.reduce((n, s, i) => n + Number(s !== shapes[i]), 0)
      if (changes < bestChanges && gridHoles(cur, cols) === 0) { best = [...cur]; bestChanges = changes }
      return
    }
    for (const s of tileShapes) { cur[tail[d]] = s; tryShapes(d + 1, cur) }
    cur[tail[d]] = shapes[tail[d]]
  }
  tryShapes(0, [...shapes])
  return best
}

const columnQueries = [['(min-width: 1200px)', 6], ['(min-width: 760px)', 4]] as const
const currentColumns = () => columnQueries.find(([q]) => window.matchMedia(q).matches)?.[1] ?? 2

function useGridColumns() {
  const [cols, setCols] = useState(currentColumns)
  useEffect(() => {
    const lists = columnQueries.map(([q]) => window.matchMedia(q))
    const update = () => setCols(currentColumns())
    lists.forEach(l => l.addEventListener('change', update))
    return () => lists.forEach(l => l.removeEventListener('change', update))
  }, [])
  return cols
}

export function Gallery() {
  const [cat, setCat] = useState<(typeof cats)[number]>('All')
  const [open, setOpen] = useState<number | null>(null)
  const [expanded, setExpanded] = useState(false)
  const list = cat === 'All' ? gallery : gallery.filter(p => p.category === cat)
  const shown = expanded ? list : list.slice(0, GALLERY_PREVIEW)
  const hidden = list.length - shown.length
  const cols = useGridColumns()
  const shapes = fillGrid(shown.map((p, i) => shape(i, ...(dims[p.src] ?? [4, 3]))), cols)
  return (
    <section className="section gallery" id="gallery" aria-labelledby="gal-title">
      <div className="frame">
        <SectionHead id="gal-title" light split eyebrow="Gallery"
          title={<>A Glimpse Into <span className="serif" style={{ color: 'var(--gold-400)' }}>SRV.</span></>}
          intro="Real moments from our campus, classrooms, celebrations and tours. Tap any photo to view it full-screen." />
        <LayoutGroup id="gal-tabs">
          <div className="tabs" role="toolbar" aria-label="Filter photos by category">
            {cats.map(c => (
              <button key={c} className="tab" aria-pressed={cat === c} aria-selected={cat === c} onClick={() => { setCat(c); setExpanded(false) }}>
                {cat === c && <motion.span layoutId="gpill" className="pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                {c}
              </button>
            ))}
          </div>
        </LayoutGroup>
        <motion.div layout className="g-grid" id="gallery-grid">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.button layout key={p.src} className={'g-item ' + shapes[i]} onClick={() => setOpen(i)}
                initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} aria-label={`View photo: ${p.alt}`}>
                <Img name={p.src} alt="" sizes="(min-width: 1200px) 33vw, 50vw" />
                <span>{p.category}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          {list.length > GALLERY_PREVIEW && (
            <button type="button" className="btn btn-glass" aria-expanded={expanded} aria-controls="gallery-grid"
              onClick={() => setExpanded(e => !e)}>
              {expanded
                ? <>Show less <ChevronUp aria-hidden="true" /></>
                : <>Read more <span style={{ opacity: 0.75 }}>(+{hidden} photos)</span> <ChevronDown aria-hidden="true" /></>}
            </button>
          )}
          <a className="btn btn-glass" href={`${site}/gallery.php`}>Browse the full photo archive <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <Lightbox photos={list} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </section>
  )
}
