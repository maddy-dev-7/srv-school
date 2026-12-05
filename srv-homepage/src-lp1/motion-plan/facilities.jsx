import { official } from '../content'

const facilities = [
  {
    title: 'Library',
    image: 'library.webp',
    alt: 'A student browsing books in the library',
    description: 'Browse books, academic journals and digital resources for your course.',
  },
  {
    title: 'Classrooms',
    image: 'class-view.jpg',
    alt: 'Classroom with rows of desks',
    description: 'Study in spacious, ventilated classrooms with Wi-Fi.',
  },
  {
    title: 'Computer lab',
    image: 'computer-lab.webp',
    alt: 'Rows of computers in the lab',
    description: 'Use the shared computer labs and internet access for coursework and practical sessions.',
  },
  {
    title: 'Hospitality and catering lab',
    image: 'Hotel-Management-and-Catering.webp',
    alt: 'Hotel management and catering training facilities',
    description: 'Build practical skills in a dedicated lab for hotel management and catering science.',
  },
]

export function Facilities() {
  return (
    <section className="facilities-section" id="facilities" aria-labelledby="facilities-heading">
      <div className="section frame">
        <div className="section-heading">
          <h2 id="facilities-heading">Campus <em>facilities</em></h2>
          <p>Explore the spaces where students study, practise and prepare for their careers.</p>
        </div>
        <div className="facilities-grid">
          {facilities.map(facility => (
            <article className="facility-card" key={facility.title}>
              <div className="facility-image">
                <img src={official + '/images/' + facility.image} alt={facility.alt}
                  width="640" height="430" loading="lazy" decoding="async" />
              </div>
              <div className="facility-copy">
                <h3>{facility.title}</h3>
                <p>{facility.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="facilities-links">
          <a className="text-link" href={official + '/infrastructure'}>Explore infrastructure <span aria-hidden="true">↗</span></a>
          <a className="text-link" href={official + '/gallery'}>View photo gallery <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}
