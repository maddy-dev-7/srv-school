import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, ArrowUp, CheckCircle2, Clock, Info, Mail, MapPin, Navigation, Phone, Send } from 'lucide-react'
import { school, site, stages } from '../data'
import { Reveal, SectionHead, FacebookIcon, WhatsAppIcon } from '../components/ui'
import { Brand } from './Header'

/* Classes offered per stage, used by the dependent "class interested in" field. */
const classOptions: Record<string, string[]> = {
  'Kindergarten': ['Pre-KG', 'LKG', 'UKG'],
  'Primary': ['Grade I', 'Grade II', 'Grade III', 'Grade IV', 'Grade V'],
  'Middle & Secondary': ['Grade VI', 'Grade VII', 'Grade VIII', 'Grade IX', 'Grade X', 'Grade XI'],
}

type Values = { student: string; mobile: string; email: string; stage: string; cls: string; message: string }
type Errors = Partial<Record<keyof Values, string>>
const empty: Values = { student: '', mobile: '', email: '', stage: '', cls: '', message: '' }

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.student.trim().length < 2) e.student = 'Please enter the student’s name.'
  const digits = v.mobile.replace(/[\s-]/g, '').replace(/^(\+91|0)/, '')
  if (!/^[6-9]\d{9}$/.test(digits)) e.mobile = 'Enter a valid 10-digit Indian mobile number.'
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Enter a valid email address, or leave it blank.'
  if (!v.stage) e.stage = 'Choose the section you are interested in.'
  if (!v.cls) e.cls = 'Choose a class.'
  return e
}

const summary = (v: Values) =>
  `Admission enquiry — ${school.name}\n\nStudent name: ${v.student}\nMobile: ${v.mobile}\nEmail: ${v.email || '—'}\nSection: ${v.stage}\nClass: ${v.cls}\n\nMessage:\n${v.message || '—'}`

// Optional backend: set VITE_ENQUIRY_ENDPOINT to a URL that accepts a JSON POST
// (e.g. the school's form handler). Without it, the form hands the enquiry to the
// visitor's email or WhatsApp app and says so — it never reports a fake submission.
const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined

type Status = { kind: 'ok' | 'info' | 'err'; text: React.ReactNode } | null

/* ---------- 16 Contact & enquiry ---------- */
export function Contact() {
  const [v, setV] = useState<Values>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<Status>(null)

  useEffect(() => {
    const onHash = () => {
      if (sessionStorage.getItem('srv-enquiry') === 'admission') {
        sessionStorage.removeItem('srv-enquiry')
        setTimeout(() => document.getElementById('f-student')?.focus({ preventScroll: true }), 600)
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const set = (k: keyof Values, val: string) => {
    const next = { ...v, [k]: val, ...(k === 'stage' ? { cls: '' } : {}) }
    setV(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k: keyof Values) => { setTouched(t => ({ ...t, [k]: true })); setErrors(validate(v)) }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    setTouched({ student: true, mobile: true, email: true, stage: true, cls: true })
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus()
      setStatus({ kind: 'err', text: 'Please correct the highlighted fields.' })
      return
    }
    setStatus(null)
    if (endpoint) {
      setBusy(true)
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...v, school: school.name, submittedAt: new Date().toISOString() }) })
        if (!res.ok) throw new Error(String(res.status))
        setStatus({ kind: 'ok', text: <>Thank you — your enquiry has been received by the school office. We will contact you on {v.mobile}.</> })
        setV(empty); setTouched({})
      } catch {
        setStatus({ kind: 'err', text: <>We couldn’t send your enquiry just now. Please try again, or call <a href={school.phones[0].href}>{school.phones[0].label}</a>.</> })
      } finally { setBusy(false) }
      return
    }
    // No server configured: hand off to the visitor's email app, honestly.
    const mailto = `mailto:${school.email}?subject=${encodeURIComponent(`Admission enquiry: ${v.student} (${v.cls})`)}&body=${encodeURIComponent(summary(v))}`
    window.location.href = mailto
    setStatus({
      kind: 'info',
      text: <>Your email app should now open with this enquiry addressed to {school.email}. <strong>It is not sent until you press Send there.</strong> Prefer WhatsApp? <a href={`${school.whatsapp}?text=${encodeURIComponent(summary(v))}`} target="_blank" rel="noopener">Send it on WhatsApp</a> or call <a href={school.phones[0].href}>{school.phones[0].label}</a>.</>,
    })
  }

  const field = (k: keyof Values) => ({
    id: `f-${k}`, name: k, value: v[k], onBlur: () => blur(k),
    'aria-invalid': !!(touched[k] && errors[k]) || undefined,
    'aria-describedby': touched[k] && errors[k] ? `e-${k}` : undefined,
  })
  const Err = ({ k }: { k: keyof Values }) => (
    <AnimatePresence>{touched[k] && errors[k] && (
      <motion.span id={`e-${k}`} className="err" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><AlertCircle aria-hidden="true" />{errors[k]}</motion.span>
    )}</AnimatePresence>
  )
  const inv = (k: keyof Values) => !!(touched[k] && errors[k])

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="frame">
        <SectionHead id="contact-title" split eyebrow="Contact & enquiry"
          title={<>Let’s Start Your Educational <span className="serif accent">Journey.</span></>}
          intro="Visit us, call the school office or send an enquiry — we are happy to help with admissions and any questions about school life." />
        <div className="contact-grid">
          <Reveal className="contact-info">
            <div className="c-row"><span className="ic"><MapPin aria-hidden="true" /></span><div><h3>Address</h3><address>{school.name}<br />{school.address.map(a => <span key={a}>{a}<br /></span>)}</address></div></div>
            <div className="c-row"><span className="ic"><Phone aria-hidden="true" /></span><div><h3>Phone</h3><p>{school.phones.map((p, i) => <span key={p.href}>{i > 0 && ' · '}<a href={p.href}>{p.label}</a></span>)}</p></div></div>
            <div className="c-row"><span className="ic"><Mail aria-hidden="true" /></span><div><h3>Email</h3><p><a href={`mailto:${school.email}`}>{school.email}</a></p></div></div>
            <div className="c-row"><span className="ic"><Clock aria-hidden="true" /></span><div><h3>Office hours</h3><p>9:30 am – 5:30 pm</p></div></div>
            <div className="map">
              <iframe title="Map showing Sri Raam Vidyalaya Public School, Pottaneri, Mettur" src={school.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div className="contact-actions">
              <a className="btn btn-navy" href={school.maps} target="_blank" rel="noopener"><Navigation aria-hidden="true" /> Get directions</a>
              <a className="btn btn-wa" href={school.whatsapp} target="_blank" rel="noopener"><WhatsAppIcon /> WhatsApp us</a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="form-card" id="enquiry" noValidate onSubmit={submit} aria-labelledby="form-title">
              <h3 id="form-title">Admission enquiry</h3>
              <p>Fields marked <span aria-hidden="true" style={{ color: '#b42318' }}>*</span><span className="sr-only">with an asterisk</span> are required.</p>
              <div className="fields">
                <div className="field full" data-invalid={inv('student')}>
                  <label htmlFor="f-student">Student name<i aria-hidden="true">*</i></label>
                  <input {...field('student')} autoComplete="name" required onChange={e => set('student', e.target.value)} />
                  <Err k="student" />
                </div>
                <div className="field" data-invalid={inv('mobile')}>
                  <label htmlFor="f-mobile">Mobile number<i aria-hidden="true">*</i></label>
                  <input {...field('mobile')} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" required onChange={e => set('mobile', e.target.value)} />
                  <Err k="mobile" />
                </div>
                <div className="field" data-invalid={inv('email')}>
                  <label htmlFor="f-email">Email <span className="muted" style={{ fontWeight: 400 }}>(optional)</span></label>
                  <input {...field('email')} type="email" autoComplete="email" onChange={e => set('email', e.target.value)} />
                  <Err k="email" />
                </div>
                <div className="field" data-invalid={inv('stage')}>
                  <label htmlFor="f-stage">Section interested in<i aria-hidden="true">*</i></label>
                  <select {...field('stage')} required onChange={e => set('stage', e.target.value)}>
                    <option value="">Select a section</option>
                    {stages.map(s => <option key={s.id} value={s.title}>{s.title} ({s.span.split(' — ')[0]})</option>)}
                  </select>
                  <Err k="stage" />
                </div>
                <div className="field" data-invalid={inv('cls')}>
                  <label htmlFor="f-cls">Class interested in<i aria-hidden="true">*</i></label>
                  <select {...field('cls')} required disabled={!v.stage} onChange={e => set('cls', e.target.value)}>
                    <option value="">{v.stage ? 'Select a class' : 'Choose a section first'}</option>
                    {(classOptions[v.stage] ?? []).map(c => <option key={c}>{c}</option>)}
                  </select>
                  <Err k="cls" />
                </div>
                <div className="field full">
                  <label htmlFor="f-message">Message</label>
                  <textarea {...field('message')} placeholder="Anything you would like us to know — transport, previous school, questions…" onChange={e => set('message', e.target.value)} />
                </div>
              </div>
              <div className="form-foot">
                <small>{endpoint ? 'Your details are sent only to the school office.' : 'Sending opens your email app with the enquiry ready — nothing is sent until you press Send.'}</small>
                <button className="btn btn-navy btn-lg" type="submit" disabled={busy} aria-busy={busy}>
                  {busy ? <><span className="spinner" aria-hidden="true" /> Sending…</> : <>Send enquiry <Send aria-hidden="true" /></>}
                </button>
              </div>
              <div aria-live="polite" role="status">
                <AnimatePresence>
                  {status && (
                    <motion.div className={'status ' + status.kind} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      {status.kind === 'ok' ? <CheckCircle2 aria-hidden="true" /> : status.kind === 'err' ? <AlertCircle aria-hidden="true" /> : <Info aria-hidden="true" />}
                      <span>{status.text}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- 17 Footer ---------- */
export function Footer() {
  const year = new Date().getFullYear()
  const [policy, setPolicy] = useState<keyof typeof policies | null>(null)
  return (
    <footer className="site-footer curve-top">
      <div className="frame">
        <p className="footer-big">Better education<br />for a <span>better world.</span></p>
        <div className="footer-grid">
          <div>
            <Brand />
            <p style={{ margin: 0, maxWidth: '40ch' }}>A CBSE school (Affiliation No. {school.affiliation}) at Sri Raam Nagar, Pottaneri, run under the aegis of the {school.trust} since {school.established}.</p>
            <div className="socials">
              <a href={school.facebook} target="_blank" rel="noopener" aria-label="Sri Raam Vidyalaya on Facebook"><FacebookIcon /></a>
              <a href={school.whatsapp} target="_blank" rel="noopener" aria-label="Message the school on WhatsApp"><WhatsAppIcon /></a>
              <a href={`mailto:${school.email}`} aria-label="Email the school"><Mail aria-hidden="true" /></a>
            </div>
          </div>
          <nav aria-label="Quick links">
            <h3>Explore</h3>
            <ul>
              <li><a href="#about">About the school</a></li>
              <li><a href="#leadership">Leadership</a></li>
              <li><a href="#facilities">Facilities</a></li>
              <li><a href="#campus-life">Campus life</a></li>
              <li><a href="#news">News & events</a></li>
              <li><a href="#gallery">Gallery</a></li>
            </ul>
          </nav>
          <nav aria-label="Academics">
            <h3>Academics</h3>
            <ul>
              {stages.map(s => <li key={s.id}><a href={`#stage-${s.id}`}>{s.title} <span style={{ opacity: .6 }}>· {s.span.split(' — ')[0]}</span></a></li>)}
              <li><a href="#admissions">Admissions</a></li>
              <li><a href={`${site}/academic-calendar.php`}>Academic calendar</a></li>
              <li><a href={`${site}/mandatory.php`}>Mandatory disclosure</a></li>
            </ul>
          </nav>
          <div>
            <h3>Contact</h3>
            <address>{school.address.map(a => <span key={a}>{a}<br /></span>)}</address>
            <ul style={{ marginTop: 14 }}>
              {school.phones.map(p => <li key={p.href}><a href={p.href}>{p.label}</a></li>)}
              <li><a href={`mailto:${school.email}`}>{school.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} {school.name}. All rights reserved.</span>
          <nav aria-label="Legal">
            <a href={`${site}/mandatory.php`}>Public disclosure</a>
            <button className="text-btn" onClick={() => setPolicy('privacy')}>Privacy Policy</button>
            <button className="text-btn" onClick={() => setPolicy('terms')}>Terms & Conditions</button>
          </nav>
        </div>
      </div>
      <PolicyDialog which={policy} onClose={() => setPolicy(null)} />
    </footer>
  )
}

const policies = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'Details you share through the admission enquiry form (student name, mobile number, email, class and message) are used only to respond to your enquiry.',
      'The school does not sell or share these details with third parties. To have your enquiry details removed, email ' + school.email + '.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'Information on this website is published by Sri Raam Vidyalaya Public School for general guidance. Admission decisions, fees and schedules are confirmed only by the school office.',
      'Photographs are the property of the school and may not be reused without permission.',
    ],
  },
}

function PolicyDialog({ which, onClose }: { which: keyof typeof policies | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (which && !d.open) d.showModal()
    if (!which && d.open) d.close()
  }, [which])
  const p = which ? policies[which] : null
  return (
    <dialog ref={ref} className="policy" onClose={onClose} onClick={e => { if (e.target === e.currentTarget) onClose() }} aria-labelledby="policy-title">
      {p && (
        <div>
          <h2 id="policy-title">{p.title}</h2>
          {p.body.map(t => <p key={t}>{t}</p>)}
          <button className="btn btn-navy" onClick={onClose} autoFocus>Close</button>
        </div>
      )}
    </dialog>
  )
}

/* ---------- Floating WhatsApp + back-to-top ---------- */
export function Floaters() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div className="floaters">
      <AnimatePresence>
        {show && (
          <motion.button className="fab top" aria-label="Back to top" initial={{ opacity: 0, y: 12, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
            <ArrowUp aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
      <motion.a className="fab wa" href={school.whatsapp} target="_blank" rel="noopener" aria-label="Chat with the school on WhatsApp"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2, type: 'spring', stiffness: 260, damping: 18 }}>
        <WhatsAppIcon />
      </motion.a>
    </div>
  )
}
