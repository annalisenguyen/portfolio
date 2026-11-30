import { Link } from 'react-router-dom'
import './Home.css'
import './DocumentPage.css'

function CoverLetter() {
  return (
    <div className="document-page">
      <header className="content-header">
        <h2 className="section-title">Cover Letter</h2>
        <p className="section-subtitle">A letter to accompany applications and writing samples</p>
      </header>

      <article className="document-card">
        <p>
          This page is ready for your cover letter. The letter itself was not included with the resume,
          so nothing has been written in its place.
        </p>
        <p>
          Send the letter text or a PDF and it can be placed here, formatted like the rest of the site.
        </p>
        <Link to="/resume" className="document-link">Back to resume</Link>
      </article>
    </div>
  )
}

export default CoverLetter
