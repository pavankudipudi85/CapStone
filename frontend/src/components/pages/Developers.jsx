import { Link } from 'react-router-dom'
import { Scale, ArrowLeft, User } from 'lucide-react'
import './Developers.css'

const LinkedinIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/>
  </svg>
)

const GlobeIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
)

const GithubIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18.92-.26 1.91-.38 2.9-.39.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .3.21.67.8.55C20.22 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/>
  </svg>
)

const team = [
  {
    name: 'B. Sathvika',
    role: 'Frontend Developer',
    links: {
      linkedin: 'https://www.linkedin.com/in/boggarapu-lakshmi-sathvika-3774b82ba/',
      portfolio: 'https://sathvika-portfolio-five.vercel.app/',
      github: 'https://github.com/2300031688',
    },
  },
  {
    name: 'A.S. Pranay',
    role: 'Backend Developer',
    links: {
      linkedin: 'https://www.linkedin.com/in/shanmuk-pranay-araveeti-66abb12ba/',
      portfolio: 'https://s-pranay-portfolio.vercel.app/',
      github: 'https://github.com/ShanmukPranay',
    },
  },
  { name: 'K. Pavan', role: 'AI / ML Developer', links: {} },
  { name: 'P. Mohana Priya', role: 'Frontend Developer', links: {} },
]

export default function Developers() {
  return (
    <div className="dev-page">
      <header className="dev-nav">
        <Link to="/" className="dev-brand">
          <Scale size={26} />
          <span>Evidence-Traceable</span>
        </Link>
        <Link to="/" className="dev-back">
          <ArrowLeft size={18} />
          <span>Back to About</span>
        </Link>
      </header>

      <section className="dev-hero">
        <h1>
          Meet the <span className="grad">Team</span>
        </h1>
        <p>
          The people behind the Evidence-Traceable Information Extraction Platform.
        </p>
      </section>

      <section className="dev-grid">
        {team.map((m, i) => {
          const { linkedin, portfolio, github } = m.links || {}
          const hasAny = linkedin || portfolio || github
          return (
            <div className="dev-card" key={i}>
              <div className="dev-avatar">
                <User size={28} />
              </div>
              <h3>{m.name}</h3>
              <span className="dev-role-label">{m.role}</span>

              {hasAny && (
                <div className="dev-socials">
                  {linkedin && (
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dev-social"
                      aria-label={m.name + ' on LinkedIn'}
                      title="LinkedIn"
                    >
                      <LinkedinIcon size={18} />
                    </a>
                  )}
                  {portfolio && (
                    <a
                      href={portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dev-social"
                      aria-label={m.name + ' portfolio'}
                      title="Portfolio"
                    >
                      <GlobeIcon size={18} />
                    </a>
                  )}
                  {github && (
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dev-social"
                      aria-label={m.name + ' on GitHub'}
                      title="GitHub"
                    >
                      <GithubIcon size={18} />
                    </a>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </section>

      <footer className="dev-footer">
        <div className="dev-brand">
          <Scale size={22} />
          <span>Evidence-Traceable</span>
        </div>
        <p>
          © {new Date().getFullYear()} Evidence-Traceable Information Extraction Platform. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
