import { AdmissionActions } from '../components/motion-elements'
import { admissions, official, primaryCall, primaryPhone } from '../content'

export function Admissions() {
  return (
    <section className="admissions" id="admissions" aria-labelledby="admissions-heading">
      <div className="frame">
        <div className="admissions-inner">
          <div className="admissions-copy">
            <h2 id="admissions-heading">Start your <em>SRV application</em></h2>
            <p>Ready to apply? Use SRV’s online portal or call the admissions team for help choosing a programme.</p>
            <AdmissionActions>
              <a className="button button-gold" href={admissions}>Apply online <span aria-hidden="true">↗</span></a>
              <a className="button button-outline" href={primaryCall}>Call {primaryPhone}</a>
            </AdmissionActions>
          </div>
          <div className="admissions-image">
            <img src={official + '/images/teaching-view.webp'} alt="A lecturer speaking with students"
              width="640" height="430" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </section>
  )
}

