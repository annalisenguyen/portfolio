import { Link } from 'react-router-dom'
import './Home.css'
import './DocumentPage.css'

function CoverLetter() {
  return (
    <div className="document-page">
      <header className="content-header">
        <h2 className="section-title">Cover Letter</h2>
        <p className="section-subtitle">This section features a sample cover letter to a teacher assistant position, written for professional development with UNC class ENGL300.</p>
      </header>

      <article className="document-card">
        <h3>Cover Letter Sample</h3>
        <object
          data="/cover-letter-sample.pdf#view=FitH"
          type="application/pdf"
          className="document-pdf-preview"
          aria-label="Cover Letter Sample PDF"
        >
          <p>
            Preview unavailable in this browser.{' '}
            <a href="/cover-letter-sample.pdf" target="_blank" rel="noopener noreferrer">
              Open the cover letter PDF
            </a>.
          </p>
        </object>
        <p>
          <a href="/cover-letter-sample.pdf" className="document-link" target="_blank" rel="noopener noreferrer">
            Read Cover Letter (PDF) →
          </a>
        </p>
        <Link to="/resume" className="document-link">Back to resume</Link>
      </article>
    </div>
  )
}

export default CoverLetter
