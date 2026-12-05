import { useReducedMotion } from 'motion/react'
import { CardBody, CardContainer, CardItem } from '../components/3d-card'
import { institutions, official } from '../content'

function InstitutionCard({ institute }) {
  return <article className="institution-card">
    <a className="institution-link" href={official + institute.page}>
      <div className="institution-photo">
        <img src={institute.image} alt={institute.alt} loading="lazy" width="600" height="420"
          onError={event => {
            if (institute.fallback && !event.currentTarget.src.endsWith(institute.fallback)) {
              event.currentTarget.src = institute.fallback
              event.currentTarget.alt = ''
            }
          }} />
      </div>
      <div className="institution-body">
        <p className="eyebrow">Since {institute.established}</p>
        <h3>{institute.title}</h3>
        <p>{institute.affiliation}</p>
        <span className="text-link">Explore institution <span aria-hidden="true">↗</span></span>
      </div>
    </a>
  </article>
}

export function Institutions() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="section frame" id="institutions" aria-labelledby="institutions-heading">
      <div className="section-heading">
        <h2 id="institutions-heading">Our institutions</h2>
        <p>Three institutions in Sivakasi, with study options in arts and science, teacher education, and hospitality.</p>
      </div>
      <div className="institution-grid">
        {institutions.map(institute => (
          <div className="institution-slot" key={institute.id}>
            {reducedMotion ? <InstitutionCard institute={institute} /> :
              <CardContainer containerClassName="p-0 block" className="block w-full">
                <CardBody className="h-auto w-full">
                  <CardItem className="w-full" translateZ={10}><InstitutionCard institute={institute} /></CardItem>
                </CardBody>
              </CardContainer>
            }
          </div>
        ))}
      </div>
    </section>
  )
}

