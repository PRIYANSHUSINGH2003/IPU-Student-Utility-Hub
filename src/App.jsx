import { useEffect, useState } from 'react'
import Calculator from './components/Calculator.jsx'
import Planner from './components/Planner.jsx'
import Guides from './components/Guides.jsx'
import InfoPage from './components/InfoPage.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import AdSlot from './components/AdSlot.jsx'
import Resources from './components/Resources.jsx'
import Attendance from './components/Attendance.jsx'
import SgpaPage from './components/SgpaPage.jsx'
import StudentSupport from './components/StudentSupport.jsx'
import PromotionChecker from './components/PromotionChecker.jsx'
import Icon from './components/Icons.jsx'
import { pageMetadata, SITE_URL } from './lib/pageMetadata.js'
import './App.css'

function getCurrentPath(initialPath) {
  const sourcePath = initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
  const path = sourcePath.replace(/\/+$/, '') || '/'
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
          <h1>Calculate your GGSIPU CGPA, SGPA & <span>percentage.</span></h1>
          <p className="hero-description">Use course-wise grade points, convert CGPA to percentage, check eligibility cutoffs, and plan your next semester — all in one student utility.</p>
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
        <div className="feature-card feature-sgpa">
          <div className="feature-topline"><span className="feature-number">02</span><span className="feature-icon sgpa-feature-icon"><Icon name="calculator" size={20} /></span></div>
          <div className="feature-card-content"><span className="section-kicker">COURSE-WISE GRADES</span><h3>Calculate SGPA from every subject.</h3><p>Use each course’s letter grade and credits to get a weighted semester SGPA.</p><a href="/sgpa-calculator" onClick={(event) => { event.preventDefault(); onNavigate('/sgpa-calculator') }}>Open SGPA calculator <Icon name="arrowRight" size={15} /></a></div>
          <div className="feature-decoration sgpa-decoration"><strong>Σ C × GP</strong><small>Weighted grade points</small><div><i /></div></div>
        </div>
        <div className="feature-card feature-planner">
          <div className="feature-topline"><span className="feature-number">03</span><span className="feature-icon"><Icon name="target" size={20} /></span></div>
          <div className="feature-card-content"><span className="section-kicker">PLAN WITH PURPOSE</span><h3>Set a target for your next semester.</h3><p>Find the average SGPA you need based on your current CGPA and the semesters you have left.</p><a href="/planner" onClick={(event) => { event.preventDefault(); onNavigate('/planner') }}>Open target planner <Icon name="arrowRight" size={15} /></a></div>
          <div className="feature-decoration planner-decoration"><span>8.00</span><small>Target CGPA</small><div><i /></div></div>
        </div>
        <div className="feature-card feature-promotion">
          <div className="feature-topline"><span className="feature-number">06</span><span className="feature-icon"><Icon name="graduation" size={20} /></span></div>
          <div className="feature-card-content"><span className="section-kicker">ACADEMIC YEAR CREDITS</span><h3>Check the year-promotion credit threshold.</h3><p>Estimate whether earned credits meet the 50% threshold in Ordinance 11, clause 11.5.</p><a href="/promotion-checker" onClick={(event) => { event.preventDefault(); onNavigate('/promotion-checker') }}>Open promotion checker <Icon name="arrowRight" size={15} /></a></div>
          <div className="feature-decoration planner-decoration"><span>50%</span><small>Credit threshold</small><div><i /></div></div>
        </div>
        <div className="feature-card feature-guides">
          <div className="feature-topline"><span className="feature-number">04</span><span className="feature-icon guide-feature-icon"><Icon name="bookOpen" size={20} /></span></div>
          <div className="feature-card-content"><span className="section-kicker">READ & GET CLARITY</span><h3>Understand the rules, not just the result.</h3><p>Explore grade conversion notes, result-day checklists, and answers to common student questions.</p><a href="/guides" onClick={(event) => { event.preventDefault(); onNavigate('/guides') }}>Explore student guides <Icon name="arrowRight" size={15} /></a></div>
          <div className="feature-decoration guide-decoration"><div><span /><span /><span /><span /></div><b><Icon name="check" size={19} /></b></div>
        </div>
        <div className="feature-card feature-attendance">
          <div className="feature-topline"><span className="feature-number">05</span><span className="feature-icon attendance-feature-icon"><Icon name="calendar" size={20} /></span></div>
          <div className="feature-card-content"><span className="section-kicker">STAY ON TRACK</span><h3>Plan your attendance before the next review.</h3><p>Check your current percentage and estimate how many upcoming classes you need to attend.</p><a href="/attendance" onClick={(event) => { event.preventDefault(); onNavigate('/attendance') }}>Open attendance planner <Icon name="arrowRight" size={15} /></a></div>
          <div className="feature-decoration attendance-decoration"><strong>75%</strong><small>Example target</small><div><i /></div></div>
        </div>
      </section>

      <section className="support-home-cta">
        <div className="support-home-icon"><Icon name="lifeBuoy" size={22} /></div>
        <div><div className="section-kicker">RESULT ISSUE OR ACADEMIC CONCERN?</div><h2>Know the next step, and the right official contact.</h2><p>Check the two-week rechecking reference and find GGSIPU's official grievance route.</p></div>
        <a className="button button-primary" href="/student-support" onClick={(event) => { event.preventDefault(); onNavigate('/student-support') }}>Open student support <Icon name="arrowRight" size={15} /></a>
      </section>

      <section className="closing-note">
        <div className="closing-note-icon"><Icon name="info" size={19} /></div>
        <div><strong>Independent student utility — not an official GGSIPU service.</strong><p>Conversion rules can vary by programme. Always verify official ordinances, notices, grade cards, and recruiter instructions before formal submissions.</p></div>
        <a href="https://www.ipu.ac.in/" target="_blank" rel="noreferrer">Official GGSIPU <Icon name="external" size={14} /></a>
      </section>

      <section className="home-resources-preview">
        <div className="section-heading-row">
          <div><div className="section-kicker">OFFICIAL STUDENT LINKS</div><h2>Go straight to the source.</h2><p>Quick access to GGSIPU academic calendars, examination notices, datesheets, results, and official records.</p></div>
          <a className="hero-text-link" href="/resources" onClick={(event) => { event.preventDefault(); onNavigate('/resources') }}>View all resources <Icon name="arrowRight" size={15} /></a>
        </div>
        <div className="home-resource-links">
          <a href="https://www.ipu.ac.in/acadcalendar.php" target="_blank" rel="noreferrer"><span><Icon name="calendarDays" size={17} /></span><strong>Academic calendar</strong><small>2026–27 session calendar</small><Icon name="arrowUpRight" size={15} /></a>
          <a href="https://examdept.ggsipu.ac.in/notices/" target="_blank" rel="noreferrer"><span><Icon name="bell" size={17} /></span><strong>Exam notices</strong><small>Official circulars & schedules</small><Icon name="arrowUpRight" size={15} /></a>
          <a href="https://www.ipu.ac.in/exam_results.php" target="_blank" rel="noreferrer"><span><Icon name="fileCheck" size={17} /></span><strong>Result notices</strong><small>Semester & annual results</small><Icon name="arrowUpRight" size={15} /></a>
          <a href="https://examdept.ggsipu.ac.in/datesheets/" target="_blank" rel="noreferrer"><span><Icon name="calendar" size={17} /></span><strong>Datesheets</strong><small>Programme-wise schedules</small><Icon name="arrowUpRight" size={15} /></a>
        </div>
      </section>
    </div>
  )
}

function App({ initialPath } = {}) {
  const [route, setRoute] = useState(() => getCurrentPath(initialPath))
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
    if (canonical) canonical.href = `${SITE_URL}${route}`

    let ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.content = metadata.title
    let ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription) ogDescription.content = metadata.description
    let ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) ogUrl.content = `${SITE_URL}${route}`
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
  } else if (route === '/sgpa-calculator') {
    content = <SgpaPage onNavigate={navigate} />
  } else if (route === '/planner') {
    content = <Planner formulaId={formulaId} onFormulaChange={setFormulaId} />
  } else if (route === '/attendance') {
    content = <Attendance />
  } else if (route === '/guides') {
    content = <Guides />
  } else if (route === '/resources') {
    content = <Resources />
  } else if (route === '/student-support') {
    content = <StudentSupport />
  } else if (route === '/promotion-checker') {
    content = <PromotionChecker />
  } else {
    content = <InfoPage path={route} />
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader route={route} onNavigate={navigate} />
      <main id="main-content" className="main-content">{content}</main>
      <SiteFooter onNavigate={navigate} />
      <div className="mobile-bottom-note"><Icon name="lock" size={13} /> Private calculations · No login</div>
    </div>
  )
}

export default App
