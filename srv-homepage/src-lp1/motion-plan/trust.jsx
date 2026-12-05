import { useReducedMotion } from 'motion/react'
import { InView } from '../components/in-view'
import { leaders, official } from '../content'

export function Trust() {
  const reducedMotion = useReducedMotion()
  const trustHeading = <h2 id="trust-heading">Selvarathi<br />Educational Trust</h2>
  return (
    <section className="section frame" id="about" aria-labelledby="trust-heading">
      <div className="trust-layout">
        <figure className="trust-image">
          <img src="/images/trust.webp" alt="Selvarathi Educational Trust building" width="760" height="580" loading="lazy" />
          <figcaption>Sivakasi West, Tamil Nadu</figcaption>
        </figure>
        <div className="trust-copy">
          <p className="eyebrow">Founded in 2006</p>
          {reducedMotion ? trustHeading :
            <InView once viewOptions={{ amount: 0.55 }} transition={{ duration: 0.48 }}
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>{trustHeading}</InView>}
          <p>Local educators founded the trust to expand access to higher education for rural students in and around Sivakasi. Today, its three co-educational institutions serve students across arts and science, teacher education, and hospitality.</p>
          <a className="text-link" href={official + '/about'}>About SRV <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="leadership">
        <h3>Leadership</h3>
        <div className="leader-grid">
          {leaders.map(leader => (
            <article className="leader" key={leader.name}>
              <img src={leader.image} alt={leader.name} width="150" height="150" loading="lazy" />
              <div>
                <h4>{leader.name}</h4>
                <p>{leader.role}</p>
                <small>{leader.qualification}</small>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

