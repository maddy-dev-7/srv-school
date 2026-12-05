import { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import MotionPlan from './MotionPlan'
import { admissions, maps, official, primaryCall, primaryPhone } from './content'
import './styles.css'

const navigation = [
  ['Institutions', '#institutions'],
  ['Programmes', '#programmes'],
  ['Facilities', '#facilities'],
  ['About', '#about'],
  ['Contact', '#contact'],
]

function Brand() {
  return <a className="brand" href="#top" aria-label="SRV Group of Institutions home">
    <img src="/images/logo.webp" alt="" width="58" height="58" />
    <span><strong>SRV</strong><small>Group of Institutions</small></span>
  </a>
}

function Header() {
  const [expanded, setExpanded] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  return (
    <header id="top" className="site-header">
      <div className="utility"><div className="frame utility-inner">
        <a href={maps}>Sivakasi, Tamil Nadu <span aria-hidden="true">↗</span></a>
        <div>
          <a href={official + '/placement'}>Placement</a>
          <a href={official + '/contact-us'}>Scholarship</a>
          <a href={primaryCall}>{primaryPhone}</a>
        </div>
      </div></div>
      <div className="frame header-row" onKeyDown={event => {
        if (event.key === 'Escape' && expanded) {
          setExpanded(false)
          menu.current?.focus()
        }
      }}>
        <Brand />
        <button ref={menu} type="button" className="menu-button" aria-controls="main-nav" aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}>{expanded ? 'Close' : 'Menu'}</button>
        <nav className={'primary-nav' + (expanded ? ' is-open' : '')} aria-label="Main" id="main-nav">
          {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setExpanded(false)}>{label}</a>)}
          <a className="button button-navy header-apply" href={admissions}>Apply online <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="frame">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <address>Srivilliputhur Main Road<br />Sivakasi West 626 124<br />Virudhunagar District, Tamil Nadu</address>
            <a className="text-link" href={maps}>Get directions <span aria-hidden="true">↗</span></a>
          </div>
          <div>
            <h2>Campus links</h2>
            <ul>
              <li><a href={official + '/infrastructure'}>Infrastructure</a></li>
              <li><a href={official + '/gallery'}>Gallery</a></li>
              <li><a href={official + '/placement'}>Placement</a></li>
              <li><a href={official + '/alumni'}>Alumni registration</a></li>
              <li><a href="https://docs.google.com/forms/d/e/1FAIpQLScizdIz_x6SlogaR6HvRus0o0L2kVPSlEZVGJyaPd7lLyClDw/viewform">Careers at SRV</a></li>
            </ul>
          </div>
          <div>
            <h2>Admissions enquiries</h2>
            <ul>
              <li><a href={primaryCall}>{primaryPhone}</a></li>
              <li><a href="tel:+919380005300">+91 93800 05300</a></li>
              <li><a href="mailto:admin@srvedu.ac.in">admin@srvedu.ac.in</a></li>
              <li><a href="mailto:pv@srvedu.ac.in">pv@srvedu.ac.in</a></li>
              <li><a href="https://wa.me/919380006900">WhatsApp admissions <span aria-hidden="true">↗</span></a></li>
            </ul>
          </div>
          <div>
            <h2>Online payments</h2>
            <ul>
              <li><a href="https://srvcolleges.campus365.io/">Arts & Science fees</a></li>
              <li><a href="https://srvedu.campus365.io/">B.Ed. fees</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© SRV Group of Institutions</span>
          <div>
            <a href="https://www.facebook.com/SRVEdu/">Facebook</a>
            <a href="https://www.instagram.com/srvcas/">Instagram</a>
            <a href="https://www.youtube.com/@srvcollegessivakasi4520">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header /><MotionPlan /><Footer />
  </MotionConfig>
)

