import { useEffect, useState } from 'react'
import Calculator from './components/Calculator.jsx'
import Planner from './components/Planner.jsx'
import Guides from './components/Guides.jsx'
import InfoPage from './components/InfoPage.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import AdSlot from './components/AdSlot.jsx'
import Icon from './components/Icons.jsx'
import './App.css'

const pageMetadata = {
  '/': {
    title: 'IPU Student Utility Hub | CGPA, SGPA & Percentage Calculator',
    description: 'Calculate GGSIPU CGPA and SGPA percentages, compare conversion rules, and check common placement cutoffs with a free browser-based student utility.',
  },
  '/planner': {
    title: 'Target SGPA Planner | IPU Student Utility Hub',
    description: 'Estimate the average SGPA needed in your remaining semesters to reach a target CGPA or equivalent percentage.',
  },
  '/guides': {
    title: 'GGSIPU Exam & Result Guides | IPU Student Utility Hub',
    description: 'Read clear student guides about CGPA conversion, reappear results, grade discrepancies, and common GGSIPU student questions.',
  },
  '/about': {
    title: 'About Us | IPU Student Utility Hub',
    description: 'Learn about the independent, privacy-first academic calculator and student checklist project for GGSIPU students.',
  },
  '/privacy': {
    title: 'Privacy Policy | IPU Student Utility Hub',
    description: 'Understand how IPU Student Utility Hub processes calculator inputs locally in your browser without login or academic-data uploads.',
  },
  '/disclaimer': {
    title: 'Disclaimer | IPU Student Utility Hub',
    description: 'Read the limitations and official-rule guidance for calculations and informational checklists on IPU Student Utility Hub.',
  },
}

function getCurrentPath() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  return pageMetadata[path] ? path : '/'
}

function TrustBadge() {
  return (
    <div className="trust-badge">
      <span className="trust-badge-icon"><Icon name="shield" size={16} /></span>
      <span>100% Browser-Based <i /> No Login Required <i /> Independent Student Utility</span>
    </div>
  )
}

function HomePage({ formulaId, onFormulaChange, onNavigate }) {
  return (
    <div className="page-stack">
      <section className="home-hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> YOUR ACADEMIC COMPANION</div>
          <h1>Make your next academic move with <span>clarity.</span></h1>
          <p className="hero-description">Calculate your CGPA, understand percentage cutoffs, and plan your next semester — all in one simple student utility.</p>
          <TrustBadge />
          <div className="hero-actions">
            <a className="button button-primary" href="#calculator-tool" onClick={(event) => { event.preventDefault(); document.getElementById('calculator-tool')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>
              Open CGPA calculator <Icon name="arrowRight" size={17} />
            </a>
            <a className="hero-text-link" href="/guides" onClick={(event) => { event.preventDefault(); onNavigate('/guides') }}>
              Explore student guides <Icon name="arrowUpRight" size={15} />
            </a>
          </div>
          <div className="hero-proof"><span className="proof-avatars"><i>IP</i><i>U</i><i>+</i></span><span>Built for everyday student questions</span></div>
        </div>

        <div className="hero-visual" aria-label="Example academic progress summary">
          <div className="hero-glow" />
          <div className="floating-spark spark-one">✳</div>
          <div className="floating-spark spark-two">✦</div>
          <div className="progress-card">
            <div className="progress-card-top"><span>ACADEMIC SNAPSHOT</span><span className="live-dot" /></div>
            <div className="progress-card-title">Your progress, at a glance.</div>
            <div className="progress-stat-row"><div><small>Current CGPA</small><strong>8.20<span> / 10</span></strong></div><div className="grade-chip">Excellent</div></div>
            <div className="progress-bar-label"><span>Semester progress</span><b>4 of 8</b></div>
            <div className="progress-track"><span /></div>
            <div className="progress-divider" />
            <div className="progress-bottom"><div className="progress-mini-icon"><Icon name="chart" size={17} /></div><div><strong>82.00%</strong><small>Example conversion · Ordinance 11</small></div><span className="mini-arrow"><Icon name="arrowUpRight" size={16} /></span></div>
          </div>
          <div className="floating-note floating-note-top"><span className="floating-note-icon"><Icon name="check" size={15} /></span><span><strong>Quick eligibility</strong><small>Check common cutoffs</small></span></div>
          <div className="floating-note floating-note-bottom"><span className="floating-note-icon violet"><Icon name="target" size={15} /></span><span><strong>Plan ahead</strong><small>Know your next SGPA goal</small></span></div>
          <span className="visual-caption">Illustrative preview · Not a student record</span>
        </div>
      </section>

      <div className="trust-strip">
        <div><Icon name="lock" size={17} /><span><strong>Private by design</strong><small>Inputs stay in your browser</small></span></div>
        <div><Icon name="zap" size={17} /><span><strong>Instant calculations</strong><small>No account or sign-up</small></span></div>
        <div><Icon name="bookOpen" size={17} /><span><strong>Student-first guides</strong><small>Clear notes, useful context</small></span></div>
      </div>

      <AdSlot variant="top-banner" />

      <section id="calculator-tool" className="calculator-section">
        <div className="section-heading-row">
          <div><div className="section-kicker">01 / CALCULATE</div><h2>Know your academic numbers.</h2><p>Use your official grade card values for the most reliable estimate.</p></div>
          <span className="heading-aside"><Icon name="shield" size={15} /> No data leaves this page</span>
        </div>
        <Calculator formulaId={formulaId} onFormulaChange={onFormulaChange} />
      </section>

      <AdSlot variant="in-content" />

      <section className="home-feature-grid">
        <div className="feature-card feature-planner">
          <div className="feature-topline"><span className="feature-number">02</span><span className="feature-icon"><Icon name="target" size={20} /></span></div>
          <div className="feature-card-content"><span className="section-kicker">PLAN WITH PURPOSE</span><h3>Set a target for your next semester.</h3><p>Find the average SGPA you need based on your current CGPA and the semesters you have left.</p><a href="/planner" onClick={(event) => { event.preventDefault(); onNavigate('/planner') }}>Open target planner <Icon name="arrowRight" size={15} /></a></div>
          <div className="feature-decoration planner-decoration"><span>8.00</span><small>Target CGPA</small><div><i /></div></div>
        </div>
        <div className="feature-card feature-guides">
          <div className="feature-topline"><span className="feature-number">03</span><span className="feature-icon guide-feature-icon"><Icon name="bookOpen" size={20} /></span></div>
          <div className="feature-card-content"><span className="section-kicker">READ & GET CLARITY</span><h3>Understand the rules, not just the result.</h3><p>Explore grade conversion notes, result-day checklists, and answers to common student questions.</p><a href="/guides" onClick={(event) => { event.preventDefault(); onNavigate('/guides') }}>Explore student guides <Icon name="arrowRight" size={15} /></a></div>
          <div className="feature-decoration guide-decoration"><div><span /><span /><span /><span /></div><b><Icon name="check" size={19} /></b></div>
        </div>
      </section>

      <section className="closing-note">
        <div className="closing-note-icon"><Icon name="info" size={19} /></div>
        <div><strong>Independent student utility — not an official GGSIPU service.</strong><p>Conversion rules can vary by programme. Always verify official ordinances, notices, grade cards, and recruiter instructions before formal submissions.</p></div>
        <a href="https://www.ipu.ac.in/" target="_blank" rel="noreferrer">Official GGSIPU <Icon name="external" size={14} /></a>
      </section>
    </div>
  )
}

function App() {
  const [route, setRoute] = useState(getCurrentPath)
  const [formulaId, setFormulaId] = useState('ordinance11')

  useEffect(() => {
    function handlePopState() {
      setRoute(getCurrentPath())
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    const metadata = pageMetadata[route] ?? pageMetadata['/']
    document.title = metadata.title
    let description = document.querySelector('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.appendChild(description)
    }
    description.content = metadata.description

    let canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.href = `https://ipu-student-utility-hub.netlify.app${route}`

    let ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.content = metadata.title
    let ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription) ogDescription.content = metadata.description
  }, [route])

  function navigate(path) {
    const nextPath = pageMetadata[path] ? path : '/'
    if (window.location.pathname !== nextPath) window.history.pushState({}, '', nextPath)
    setRoute(nextPath)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  let content
  if (route === '/') {
    content = <HomePage formulaId={formulaId} onFormulaChange={setFormulaId} onNavigate={navigate} />
  } else if (route === '/planner') {
    content = <Planner formulaId={formulaId} onFormulaChange={setFormulaId} />
  } else if (route === '/guides') {
    content = <Guides />
  } else {
    content = <InfoPage path={route} />
  }

  return (
    <div className="app-shell">
      <SiteHeader route={route} onNavigate={navigate} />
      <main className="main-content">{content}</main>
      <SiteFooter onNavigate={navigate} />
      <div className="mobile-bottom-note"><Icon name="lock" size={13} /> Private calculations · No login</div>
    </div>
  )
}

export default App
