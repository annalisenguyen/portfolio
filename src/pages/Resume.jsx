import resume from '../data/resume'
import './Home.css'
import './Resume.css'

function Resume() {
  return (
    <div className="resume">
      <header className="content-header">
        <h2 className="section-title">Resume</h2>
        <p className="section-subtitle">{resume.headline}</p>
      </header>

      <section className="resume-block">
        <h3 className="resume-heading">Summary</h3>
        <p className="resume-summary">{resume.summary}</p>
      </section>

      <section className="resume-block">
        <h3 className="resume-heading">Experience</h3>
        {resume.experience.length === 0 ? (
          <p className="resume-empty">Experience will appear here once it is added.</p>
        ) : (
          <ul className="resume-list">
            {resume.experience.map((item) => (
              <li key={`${item.organization}-${item.role}`} className="resume-item">
                <div className="resume-item-header">
                  <h4>{item.role}</h4>
                  <span>{item.dates}</span>
                </div>
                <p className="resume-org">{item.organization}</p>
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
        )}
      </section>

      <section className="resume-block">
        <h3 className="resume-heading">Education</h3>
        {resume.education.length === 0 ? (
          <p className="resume-empty">Education will appear here once it is added.</p>
        ) : (
          <ul className="resume-list">
            {resume.education.map((item) => (
              <li key={`${item.school}-${item.degree}`} className="resume-item">
                <div className="resume-item-header">
                  <h4>{item.school}</h4>
                  <span>{item.dates}</span>
                </div>
                <p className="resume-org">{item.degree}</p>
                {item.details && <p className="resume-note">{item.details}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="resume-block">
        <h3 className="resume-heading">Skills</h3>
        <ul className="resume-skills">
          {resume.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Resume
