import './Home.css'
import './DocumentPage.css'

const samples = [
  {
    title: 'Copy Editing',
    description: 'A before-and-after or marked-up editing sample will go here, showing line edits, clarity, and consistency.'
  },
  {
    title: 'Recommendation Report',
    description: 'A recommendation report will go here, with the audience, findings, and the recommendation itself.'
  }
]

function Portfolio() {
  return (
    <div className="document-page">
      <header className="content-header">
        <h2 className="section-title">Portfolio</h2>
        <p className="section-subtitle">Professional writing samples beyond published creative work</p>
      </header>

      <div className="document-grid">
        {samples.map((sample) => (
          <article key={sample.title} className="document-card">
            <h3>{sample.title}</h3>
            <p>{sample.description}</p>
            <p className="document-note">Sample not uploaded yet.</p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Portfolio
