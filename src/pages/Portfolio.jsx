import './Home.css'
import './DocumentPage.css'

const samples = [
  {
    title: 'Copy Editing Sample',
    href: '/copy-editing-sample.pdf'
  },
  {
    title: 'Developmental Editing Sample',
    href: '/developmental-editing-sample.pdf'
  }
]

function Portfolio() {
  return (
    <div className="document-page">
      <header className="content-header">
        <h2 className="section-title">Editing</h2>
        <p className="section-subtitle">This section highlights past examples of both developmental edits and copy edits on recommendation reports constructed by my peers at UNC. I worked on a team to complete the copy editing, see my edits in pink.</p>
      </header>

      <div className="document-grid">
        {samples.map((sample) => (
          <article key={sample.title} className="document-card">
            <h3>{sample.title}</h3>
            <a href={sample.href} className="document-link" target="_blank" rel="noopener noreferrer">
              View Editing Sample (PDF) →
            </a>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Portfolio
