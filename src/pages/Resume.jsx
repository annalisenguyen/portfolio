import { Link } from 'react-router-dom'
import resume from '../data/resume'
import './Home.css'
import './Resume.css'
import './DocumentPage.css'

function EntryList({ items }) {
  return (
    <ul className="resume-list">
      {items.map((item) => (
        <li key={`${item.organization}-${item.role}-${item.dates}`} className="resume-item">
          <div className="resume-item-header">
            <h4>{item.role}</h4>
            <span>{item.dates}</span>
          </div>
          <p className="resume-org">
            {item.organization}
            {item.location ? ` · ${item.location}` : ''}
          </p>
          {item.details?.length > 0 && (
            <ul className="resume-details">
              {item.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  )
}

function Resume() {
  return (
    <div className="resume">
      <header className="content-header">
        <h2 className="section-title">Resume</h2>
        <p className="section-subtitle">{resume.headline}</p>
        <p className="resume-contact">
          <a href={`mailto:${resume.contact.email}`}>{resume.contact.email}</a>
          <span>{resume.contact.phone}</span>
          <a href={resume.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>
        <a className="resume-pdf" href={resume.pdf} target="_blank" rel="noopener noreferrer">
          View Resume 2026 (PDF)
        </a>
      </header>

      <section className="resume-block">
        <h3 className="resume-heading">Education</h3>
        <ul className="resume-list">
          {resume.education.map((item) => (
            <li key={item.school} className="resume-item">
              <div className="resume-item-header">
                <h4>{item.school}</h4>
                <span>{item.dates}</span>
              </div>
              <p className="resume-org">{item.degree} · {item.location}</p>
              <ul className="resume-details">
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="resume-block">
        <h3 className="resume-heading">Certifications and Awards</h3>
        <ul className="resume-details resume-plain">
          {resume.certifications.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="resume-block">
        <h3 className="resume-heading">Publications</h3>
        <ul className="resume-list">
          {resume.publications.map((item) => (
            <li key={item.title} className="resume-item">
              <div className="resume-item-header">
                <h4>
                  {item.href ? <Link to={item.href}>{item.title}</Link> : item.title}
                </h4>
                <span>{item.dates}</span>
              </div>
              <p className="resume-org">{item.venue}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="resume-block">
        <h3 className="resume-heading">Experience</h3>
        <EntryList items={resume.experience} />
      </section>

      <section className="resume-block">
        <h3 className="resume-heading">Community Engagement</h3>
        <EntryList items={resume.community} />
      </section>

      <section className="resume-block">
        <h3 className="resume-heading">Personal Projects</h3>
        <EntryList items={resume.projects} />
      </section>
    </div>
  )
}

export default Resume
