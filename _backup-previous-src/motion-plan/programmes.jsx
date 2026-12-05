import { useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { SplittingText } from '@animate-ui/react/primitives/texts/splitting'
import { institutions, official } from '../content'

export function Programmes() {
  const [selected, setSelected] = useState(0)
  const tabs = useRef([])
  const reducedMotion = useReducedMotion()

  function handleKey(event) {
    const last = institutions.length - 1
    const next = {
      ArrowRight: (selected + 1) % institutions.length,
      ArrowLeft: (selected + last) % institutions.length,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setSelected(next)
    tabs.current[next]?.focus()
  }

  return (
    <section className="programmes" id="programmes" aria-labelledby="programmes-heading">
      <div className="section frame">
        <div className="section-heading">
          <div className="programme-heading" id="programmes-heading" role="heading" aria-level={2} aria-label="Find your programme">
            {reducedMotion ? 'Find your programme' :
              <SplittingText aria-hidden="true" text="Find your programme" type="words" inView inViewOnce stagger={0.07}
                initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.42 }} />}
          </div>
          <p>Browse degrees, diplomas and craft certificates by division.</p>
        </div>
        <div className="programme-tabs" role="tablist" aria-label="Academic divisions" onKeyDown={handleKey}>
          {institutions.map((institute, index) => (
            <button key={institute.id} ref={item => { tabs.current[index] = item }} role="tab" type="button"
              id={'tab-' + institute.id} aria-controls={'panel-' + institute.id} aria-selected={selected === index}
              tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)}>{institute.short}</button>
          ))}
        </div>
        {institutions.map((institute, index) => (
          <div key={institute.id} className="programme-panel" role="tabpanel" tabIndex={0} hidden={selected !== index}
            id={'panel-' + institute.id} aria-labelledby={'tab-' + institute.id}>
            <div className="course-groups">
              {institute.programmes.map(group => (
                <div key={group.label} className={'course-group' + (group.courses.length > 5 ? ' course-group-wide' : '')}>
                  <h3>{group.label}</h3>
                  <ul>{group.courses.map(course => <li key={course}>{course}</li>)}</ul>
                </div>
              ))}
            </div>
            <a className="text-link" href={official + institute.page}>View department details <span aria-hidden="true">↗</span></a>
          </div>
        ))}
      </div>
    </section>
  )
}

