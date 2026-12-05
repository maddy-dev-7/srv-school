import { admissions, maps, official, primaryCall, primaryPhone } from '../content'

const questions = [
  {
    title: 'How do I apply to SRV?',
    answer: <>Start on the <a href={admissions}>online application portal</a>. Complete the application, upload your photograph and follow the payment instructions shown on the portal.</>,
  },
  {
    title: 'What can I study at SRV?',
    answer: <>SRV offers programmes in Arts and Science, Education (B.Ed.), and Hotel Management and Culinary Arts. <a href="#programmes">Browse the programme list</a> to compare the options.</>,
  },
  {
    title: 'Where can I check admission eligibility?',
    answer: <>Eligibility varies by programme. Review the <a href={official + '/admission'}>admission policy</a> or call <a href={primaryCall}>{primaryPhone}</a> to confirm the requirements for your course.</>,
  },
  {
    title: 'Where is the campus?',
    answer: <>SRV Educational Institutions is on Srivilliputhur Main Road, Sivakasi West 626 124, in Virudhunagar District, Tamil Nadu. <a href={maps}>Get directions</a>.</>,
  },
  {
    title: 'Who can help with my application?',
    answer: <>Call the admissions team on <a href={primaryCall}>{primaryPhone}</a> or <a href="tel:+919380005300">+91 93800 05300</a>, or email <a href="mailto:admin@srvedu.ac.in">admin@srvedu.ac.in</a>.</>,
  },
]

export function Faq() {
  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="section frame faq-layout">
        <div className="faq-intro">
          <h2 id="faq-heading">Admissions <em>FAQs</em></h2>
          <p>Have another question? Speak to our admissions team.</p>
          <a className="text-link" href={primaryCall}>Call {primaryPhone} <span aria-hidden="true">↗</span></a>
        </div>
        <div className="faq-list">
          {questions.map(question => (
            <details key={question.title} name="srv-admissions-questions">
              <summary>{question.title}<span className="faq-toggle" aria-hidden="true" /></summary>
              <div className="faq-answer"><p>{question.answer}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
