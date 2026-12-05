import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { school, site, stages } from '../data'
import { Img } from '../components/ui'

type Item = { label: string; href: string; children?: { label: string; href: string; note?: string }[]; mega?: boolean }

const nav: Item[] = [
  { label: 'Home', href: '#top' },
  {
    label: 'About', href: '#about', children: [
      { label: 'Our story', href: '#about', note: 'Founded 2014–15 under the Sri Raam Trust' },
      { label: 'Vision & mission', href: '#vision' },
      { label: 'Leadership', href: '#leadership', note: 'Chairman’s & Principal’s notes' },
      { label: 'Recognition', href: '#recognition', note: 'CBSE affiliation & disclosures' },
    ],
  },
  { label: 'Academics', href: '#stages', mega: true },
  {
    label: 'Campus Life', href: '#campus-life', children: [
      { label: 'Life beyond the classroom', href: '#campus-life' },
      { label: 'Facilities', href: '#facilities' },
      { label: 'Student development', href: '#development' },
      { label: 'News & events', href: '#news' },
    ],
  },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export function Brand({ dark }: { dark?: boolean }) {
  return (
    <a className={'brand' + (dark ? ' dark' : '')} href="#top" aria-label={`${school.name} — home`}>
      <img src="/img/logo.png" alt="" width="46" height="46" />
      <span><strong>Sri Raam Vidyalaya</strong><small>Public School · CBSE · Mettur Dam</small></span>
    </a>
  )
}

export function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<number>(0)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobile) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMobile(false); toggleRef.current?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [mobile])

  const enter = (label: string) => { window.clearTimeout(closeTimer.current); setOpen(label) }
  const leave = () => { closeTimer.current = window.setTimeout(() => setOpen(null), 140) }

  return (
    <header className={'site-header' + (solid || open ? ' is-solid' : '')}>
      <div className="frame bar">
        <Brand />
        <nav className="main-nav" aria-label="Main">
          <ul onKeyDown={e => { if (e.key === 'Escape') setOpen(null) }}>
            {nav.map(item => {
              const hasMenu = !!item.children || item.mega
              return (
                <li key={item.label} className={'nav-item' + (open === item.label ? ' open' : '')}
                  onMouseEnter={() => hasMenu && enter(item.label)} onMouseLeave={() => hasMenu && leave()}>
                  {hasMenu ? (
                    <button className="nav-link" aria-expanded={open === item.label} aria-controls={`menu-${item.label}`}
                      onClick={() => setOpen(open === item.label ? null : item.label)}>
                      {item.label}<ChevronDown aria-hidden="true" />
                    </button>
                  ) : (
                    <a className="nav-link" href={item.href}>{item.label}</a>
                  )}
                  <AnimatePresence>
                    {hasMenu && open === item.label && (
                      <motion.div
                        id={`menu-${item.label}`}
                        className={'dropdown' + (item.mega ? ' mega' : '')}
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98, transition: { duration: 0.15 } }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        onClick={e => { if ((e.target as HTMLElement).closest('a')) setOpen(null) }}
                      >
                        {item.mega ? (
                          <>
                            {stages.map(s => (
                              <a key={s.id} className="mega-card" href={`#stage-${s.id}`}>
                                <Img name={s.image} alt="" sizes="240px" />
                                <span><strong>{s.title}</strong><small>{s.span}</small></span>
                              </a>
                            ))}
                            <div className="mega-foot">
                              <a href="#programmes">Learning explorer</a>
                              <a href="#news">Academic calendar 2026–27</a>
                              <a href={`${site}/cbse-age-limit.php`}>CBSE age limits ↗</a>
                              <a href={`${site}/listbook.php`}>Books prescribed ↗</a>
                              <a href={`${site}/teaching.php`}>Teaching faculty ↗</a>
                            </div>
                          </>
                        ) : item.children!.map(c => (
                          <a key={c.label} href={c.href}>{c.label}{c.note && <small>{c.note}</small>}</a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="header-cta">
          <a className="btn btn-ghost btn-sm" href="#contact">Enquire Now</a>
          <a className="btn btn-gold btn-sm" href="#admissions">Apply Now</a>
        </div>
        <button ref={toggleRef} className="menu-toggle" aria-label="Open menu" aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile(true)}>
          <Menu />
        </button>
      </div>

      {createPortal(<AnimatePresence>
        {mobile && (
          <motion.div
            id="mobile-menu"
            className="mobile-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => { if ((e.target as HTMLElement).closest('a')) setMobile(false) }}
          >
            <div className="frame bar">
              <Brand />
              <button className="menu-toggle" aria-label="Close menu" autoFocus onClick={() => { setMobile(false); toggleRef.current?.focus() }}><X /></button>
            </div>
            <nav className="frame" aria-label="Mobile">
              {nav.map((item, i) => (
                <motion.div key={item.label} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.04 }}>
                  {item.children || item.mega ? (
                    <details>
                      <summary>{item.label}<ChevronDown aria-hidden="true" /></summary>
                      <div>
                        {(item.mega ? stages.map(s => ({ label: `${s.title} — ${s.span}`, href: `#stage-${s.id}` })).concat([{ label: 'Learning explorer', href: '#programmes' }]) : item.children!).map(c => (
                          <a key={c.label} href={c.href}>{c.label}</a>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <a className="m-link" href={item.href}>{item.label}<ArrowRight aria-hidden="true" size={20} /></a>
                  )}
                </motion.div>
              ))}
            </nav>
            <div className="frame m-cta">
              <a className="btn btn-gold btn-lg" href="#admissions">Apply Now</a>
              <a className="btn btn-glass btn-lg" href="#contact">Enquire Now</a>
              <a className="btn btn-glass btn-lg" href={school.phones[0].href}>Call {school.phones[0].label}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </header>
  )
}
