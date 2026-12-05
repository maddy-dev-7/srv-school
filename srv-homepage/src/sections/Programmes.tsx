import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { ageLink, categoryLabels, programmes, type Category } from '../data'
import { SectionHead, Reveal } from '../components/ui'

type Tab = 'all' | Category
const tabs: Tab[] = ['all', 'kindergarten', 'primary', 'secondary', 'activities']
const label = (t: Tab) => (t === 'all' ? 'All' : categoryLabels[t])

/* ---------- 06 Learning explorer ---------- */
export function Programmes() {
  const [tab, setTab] = useState<Tab>('all')
  const [q, setQ] = useState('')
  const id = useId()
  const query = q.trim().toLowerCase()

  const list = useMemo(() => programmes.filter(p =>
    (tab === 'all' || p.category === tab) &&
    (!query || `${p.title} ${p.meta} ${p.text} ${categoryLabels[p.category]}`.toLowerCase().includes(query)),
  ), [tab, query])

  /* Slider: native horizontal scroll with snap; arrows move one "page" of cards. */
  const track = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: true, progress: 0, visible: 1 })
  const measure = useCallback(() => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft >= max - 2,
      progress: max > 0 ? el.scrollLeft / max : 0,
      visible: el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1,
    })
  }, [])
  useEffect(() => {
    const el = track.current
    if (!el) return
    el.scrollTo({ left: 0 })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [list, measure])
  const slide = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('.course')
    const gap = parseFloat(getComputedStyle(el).columnGap || '0')
    const step = card ? card.offsetWidth + gap : el.clientWidth
    const perPage = Math.max(1, Math.round((el.clientWidth + gap) / step))
    el.scrollBy({ left: dir * step * perPage, behavior: 'smooth' })
  }

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null
    if (next === null) return
    const t = tabs[(next + tabs.length) % tabs.length]
    setTab(t)
    document.getElementById(`${id}-${t}`)?.focus()
  }

  return (
    <section className="section explorer" id="programmes" aria-labelledby="prog-title">
      <div className="frame">
        <SectionHead id="prog-title" split eyebrow="Learning explorer"
          title={<>Find Your Path. Build Your <span className="serif accent">Future.</span></>}
          intro="Explore every class and co-curricular pathway at Sri Raam Vidyalaya — from Pre-KG to Grade XI, and the clubs, sports and Olympiads that complete a child’s education." />

        <div className="explorer-bar">
          <LayoutGroup id="prog-tabs">
            <div className="tabs" role="tablist" aria-label="Filter by stage">
              {tabs.map((t, i) => {
                const count = t === 'all' ? programmes.length : programmes.filter(p => p.category === t).length
                return (
                  <button key={t} id={`${id}-${t}`} role="tab" className="tab" aria-selected={tab === t} aria-controls={`${id}-panel`}
                    tabIndex={tab === t ? 0 : -1} onClick={() => setTab(t)} onKeyDown={e => onKey(e, i)}>
                    {tab === t && <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                    {label(t)}<span className="count">{count}</span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
          <label className="search">
            <span className="sr-only">Search classes and activities</span>
            <Search aria-hidden="true" />
            <input type="search" placeholder="Search e.g. Olympiad, Grade VI…" value={q} onChange={e => setQ(e.target.value)} />
          </label>
        </div>

        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${tab}`}>
          <p className="sr-only" aria-live="polite">{list.length} results</p>
          {list.length > 0 && !(edges.start && edges.end) && (
            <div className="slider-head">
              <div className="slider-progress" aria-hidden="true">
                <span style={{ width: `${edges.visible * 100}%`, left: `${edges.progress * (1 - edges.visible) * 100}%` }} />
              </div>
              <div className="slider-nav">
                <button type="button" className="slider-btn" onClick={() => slide(-1)} disabled={edges.start} aria-controls={`${id}-track`} aria-label="Previous classes"><ChevronLeft aria-hidden="true" /></button>
                <button type="button" className="slider-btn" onClick={() => slide(1)} disabled={edges.end} aria-controls={`${id}-track`} aria-label="Next classes"><ChevronRight aria-hidden="true" /></button>
              </div>
            </div>
          )}
          <div ref={track} id={`${id}-track`} className="course-slider" onScroll={measure} tabIndex={0}
            role="region" aria-roledescription="carousel" aria-label="Classes and activities">
            <AnimatePresence mode="popLayout" initial={false} onExitComplete={measure}>
              {list.map((p, i) => (
                <motion.article key={p.title} className="course" aria-roledescription="slide" aria-label={`${i + 1} of ${list.length}: ${p.title}`}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 4) * 0.04 }}>
                  <span className={'tag ' + p.category}>{categoryLabels[p.category]}</span>
                  <h3>{p.title}</h3>
                  <span className="meta">{p.meta}</span>
                  <p>{p.text}</p>
                  <a className="link-arrow up" href={p.link}>Learn more<span className="sr-only"> about {p.title}</span> <ArrowUpRight aria-hidden="true" /></a>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
          {list.length === 0 && (
            <div className="empty">No classes or activities match “{q}”. <button className="link-arrow" style={{ background: 'none', border: 0 }} onClick={() => { setQ(''); setTab('all') }}>Clear search</button></div>
          )}
        </div>

        <Reveal className="explorer-cta">
          <p>Admissions are open from Nursery onwards.<span>Check the CBSE age criteria for each class before you apply.</span></p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a className="btn btn-glass" href={ageLink}>CBSE age limits <ArrowUpRight aria-hidden="true" /></a>
            <a className="btn btn-gold" href="#admissions">Start admission <ArrowRight aria-hidden="true" /></a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
