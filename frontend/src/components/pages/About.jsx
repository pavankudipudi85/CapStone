import { Link } from 'react-router-dom'
import {
  Scale, FileSearch, ShieldCheck, Link2, Brain, FileText,
  Users, Zap, ArrowRight, LogIn, UserPlus,
} from 'lucide-react'
import './About.css'

const features = [
  { icon: <FileSearch size={28} />, title: 'AI-Powered Document Analysis', text: 'Upload contracts, filings, and evidence. Our AI parses and summarizes them in seconds.' },
  { icon: <Link2 size={28} />, title: 'Evidence Traceability', text: 'Every AI-generated claim links back to the exact source passage it was derived from.' },
  { icon: <ShieldCheck size={28} />, title: 'Secure & Private', text: 'Your documents stay encrypted. Powered by Supabase with row-level security.' },
  { icon: <Brain size={28} />, title: 'Smart Insights', text: 'Risk flags, clause detection, and precedent suggestions surfaced automatically.' },
  { icon: <FileText size={28} />, title: 'Export & Reports', text: 'Generate PDF reports with citations ready for court or client review.' },
  { icon: <Zap size={28} />, title: 'Fast Workflow', text: 'From upload to actionable analysis in under a minute - no setup required.' },
]

const steps = [
  { num: '01', title: 'Upload', text: 'Drop your legal documents - PDF, DOCX, or image scans.' },
  { num: '02', title: 'Analyze', text: 'AI extracts clauses, entities, and key evidence.' },
  { num: '03', title: 'Trace', text: 'Click any insight to jump to its source in the document.' },
  { num: '04', title: 'Export', text: 'Download a traceable report for your case file.' },
]

export default function About() {
  return (
    <div className="about-page">
      <header className="about-nav">
        <Link to="/" className="about-brand">
          <Scale size={26} />
          <span>Evidence-Traceable</span>
        </Link>
        <div className="about-nav-actions">
          <Link to="/developers" className="btn-ghost">
            <Users size={18} />
            <span>Developers</span>
          </Link>
          <Link to="/login" className="btn-ghost">
            <LogIn size={18} />
            <span>Log In</span>
          </Link>
          <Link to="/signup" className="btn-primary">
            <UserPlus size={18} />
            <span>Sign Up</span>
          </Link>
        </div>
      </header>

      <section className="about-hero">
        <div className="about-hero-inner">
          <h1>
            <span className="grad">Evidence-Traceable</span>
            <br />
            Information Extraction Platform
          </h1>
          <p>
            Every AI insight is linked back to its source. No black boxes, no
            guessing - just transparent, traceable intelligence built for
            modern practice.
          </p>
          <div className="about-hero-actions">
            <Link to="/signup" className="btn-primary btn-lg">
              Get Started Free <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn-outline btn-lg">
              Log In
            </Link>
          </div>
        </div>
        <div className="about-hero-glow" aria-hidden="true" />
      </section>

      <section className="about-stats">
        <div className="stat"><h3>100%</h3><p>Traceable insights</p></div>
        <div className="stat"><h3>&lt;60s</h3><p>Average analysis time</p></div>
        <div className="stat"><h3>256-bit</h3><p>Encryption at rest</p></div>
        <div className="stat"><h3>24/7</h3><p>Cloud availability</p></div>
      </section>

      <section className="about-section">
        <h2>Built for evidence-first workflows</h2>
        <p className="about-lead">
          Everything you need to turn raw documents into defensible, cited analysis.
        </p>
        <div className="about-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section about-how">
        <h2>How it works</h2>
        <div className="about-steps">
          {steps.map((s, i) => (
            <div className="step-card" key={i}>
              <span className="step-num">{s.num}</span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <h2>Ready to trace every insight?</h2>
        <p>Sign in and analyze your first document in minutes.</p>
        <div className="about-cta-actions">
          <Link to="/signup" className="btn-primary btn-lg">
            Get Started <ArrowRight size={18} />
          </Link>
          <Link to="/login" className="btn-outline btn-lg">
            Log In
          </Link>
        </div>
      </section>

      <footer className="about-footer">
        <div className="about-brand">
          <Scale size={22} />
          <span>Evidence-Traceable</span>
        </div>
        <p>© {new Date().getFullYear()} Evidence-Traceable Information Extraction Platform. All rights reserved.</p>
      </footer>
    </div>
  )
}

