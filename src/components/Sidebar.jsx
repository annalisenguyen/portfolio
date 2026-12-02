import { NavLink } from 'react-router-dom'
import './Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="profile-section">
        <div className="profile-image-container">
          <img 
            src="/profile.jpg" 
            alt="Annalise Nguyen" 
            className="profile-image" 
            id="profileImage"
          />
        </div>
        <h1 className="name">Annalise Nguyen</h1>
        <p className="title">Writer & Content Creator</p>
      </div>

      <div className="about-section">
        <h2>About Me</h2>
        <p className="about-text">
          Welcome to my website and writing portfolio! My name is Annalise Nguyen, and I am a senior at the University of North Carolina, studying English &amp; Comparative Literature and Education. I plan on pursuing a career in teaching to help educate and foster the young minds of future generations. Beyond this, I run a personal lifestyle blog and aim to inspire readers across various genres and formats. Outside of academia, I love to travel, craft, and cook!
        </p>
      </div>

      <nav className="sidebar-nav" aria-label="Site">
        <NavLink to="/" end className="sidebar-link">
          Writing
        </NavLink>
        <NavLink to="/resume" className="sidebar-link">
          Resume
        </NavLink>
        <NavLink to="/cover-letter" className="sidebar-link">
          Cover Letter
        </NavLink>
        <NavLink to="/portfolio" className="sidebar-link">
          Editing
        </NavLink>
      </nav>

      <div className="social-links">
        <a href="https://www.linkedin.com/in/annalise-nguyen" target="_blank" rel="noopener noreferrer" className="social-button linkedin">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
          LinkedIn
        </a>
        <a href="mailto:annalise.nguyen05@gmail.com" className="social-button email">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
          Email
        </a>
        <a href="https://annamarielifestyle.com" target="_blank" rel="noopener noreferrer" className="social-button blog">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
            <line x1="9" y1="7" x2="15" y2="7"></line>
            <line x1="9" y1="11" x2="15" y2="11"></line>
            <line x1="9" y1="15" x2="13" y2="15"></line>
          </svg>
          Blog
        </a>
      </div>
    </aside>
  )
}

export default Sidebar

