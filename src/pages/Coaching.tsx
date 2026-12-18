import { Seo } from '../components/Seo'
import { Reveal } from '../components/Reveal'
import { coaching, FORM_URL } from '../data/coaching'
import { useLang } from '../i18n'

export function Coaching() {
  const { lang } = useLang()
  const c = coaching[lang]
  return (
    <section className="page coaching">
      <Seo title={c.title} description={c.seo} />
      <h1>{c.title}</h1>
      {c.intro.map((p) => (
        <p key={p}>{p}</p>
      ))}

      <Reveal>
        <h2 className="about-sub">{c.careerTitle}</h2>
        <div className="coach-table-wrap">
          <table className="coach-table">
            <thead>
              <tr>
                {c.careerHead.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.career.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal>
        <h2 className="about-sub">{c.philosophyTitle}</h2>
        {c.philosophy.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <figure className="about-quote">
          <blockquote>{c.quote}</blockquote>
        </figure>
      </Reveal>

      <Reveal>
        <h2 className="about-sub">{c.servicesTitle}</h2>
        <p className="meta">{c.audience}</p>
        <ul className="coach-services">
          {c.services.map((s) => (
            <li key={s.title}>
              <h3>
                <span aria-hidden="true">{s.icon}</span> {s.title}
              </h3>
              {s.lead && <p className="coach-lead">{s.lead}</p>}
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <h2 className="about-sub">{c.pricingTitle}</h2>
        <ul className="coach-pricing">
          {c.pricing.map((p) => (
            <li key={p.name}>
              <span>{p.name}</span>
              <strong>
                {p.price} <small>{p.unit}</small>
              </strong>
              {p.note && <em>{p.note}</em>}
            </li>
          ))}
        </ul>
        <p className="meta">{c.payNote}</p>
      </Reveal>

      <Reveal>
        <h2 className="about-sub">{c.bookingTitle}</h2>
        <p className="meta">{c.bookingNote}</p>
        <ol className="coach-steps">
          {c.booking.map((b) => (
            <li key={b.text}>
              {b.link
                ? b.text.split(b.link).flatMap((part, i) =>
                    i === 0
                      ? [part]
                      : [
                          <a key="f" href={FORM_URL} target="_blank" rel="noopener noreferrer">
                            {b.link}
                          </a>,
                          part,
                        ],
                  )
                : b.text}
            </li>
          ))}
        </ol>
        <a className="coach-cta" href={FORM_URL} target="_blank" rel="noopener noreferrer">
          {c.cta}
        </a>
      </Reveal>
    </section>
  )
}
