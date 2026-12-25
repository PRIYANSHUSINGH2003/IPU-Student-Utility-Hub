import CourseSgpaCalculator from './CourseSgpaCalculator.jsx'
import Icon from './Icons.jsx'

export default function SgpaPage({ onNavigate }) {
  return (
    <div className="page-stack">
      <section className="page-intro compact-intro sgpa-intro">
        <div className="intro-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> COURSE-WISE GRADE CALCULATOR</div>
          <h1>Calculate your GGSIPU <span>semester SGPA.</span></h1>
          <p>Enter each course's final letter grade and credits to estimate your credit-weighted Semester Grade Point Average. No account or data upload is required.</p>
          <div className="intro-trust-line"><Icon name="shield" size={15} /> Calculated in your browser · Use credits from your programme scheme</div>
        </div>
        <div className="intro-illustration planner-illustration" aria-hidden="true">
          <div className="planner-orbit orbit-one" />
          <div className="planner-orbit orbit-two" />
          <div className="planner-illustration-card sgpa-illustration-card">
            <Icon name="calculator" size={31} />
            <strong>8.42</strong>
            <span>Illustrative SGPA</span>
            <div className="illustration-progress"><span /></div>
            <small>Credits × grade points</small>
          </div>
        </div>
      </section>

      <CourseSgpaCalculator />

      <section className="sgpa-explainer-card">
        <div className="section-kicker">UNDERSTAND THE RESULT</div>
        <h2>How the course-wise SGPA calculation works</h2>
        <p className="sgpa-formula">SGPA = Σ (course credits × course grade points) ÷ Σ course credits</p>
        <p>Enter the final letter grade shown for each course and its credit value from the applicable syllabus or scheme. The calculator multiplies each course's credits by its grade points, adds those credit points, and divides by the total credits counted.</p>
        <div className="sgpa-rules-grid">
          <div><Icon name="checkCircle" size={17} /><span><strong>Use final grades</strong><small>Choose the letter grade shown on your result or grade card.</small></span></div>
          <div><Icon name="bookOpen" size={17} /><span><strong>Check course credits</strong><small>Use the official scheme; do not assume every subject has equal credits.</small></span></div>
          <div><Icon name="info" size={17} /><span><strong>Exclude audit papers</strong><small>Revised Ordinance 11 says audit papers are not counted in SGPA or CGPA.</small></span></div>
        </div>
        <div className="guide-callout"><Icon name="shield" size={17} /><span>This is an independent estimate using the revised Ordinance 11 grade-point table. Programme-specific grade schemes and official grade cards take precedence. <a href="https://ipu.ac.in/Pubinfo2024/ntchord11150124.pdf" target="_blank" rel="noreferrer">Read the revised ordinance <Icon name="external" size={12} /></a>.</span></div>
        <div className="sgpa-related-links">
          <button type="button" className="text-button" onClick={() => onNavigate('/')}>CGPA and percentage calculator <Icon name="arrowRight" size={14} /></button>
          <button type="button" className="text-button" onClick={() => onNavigate('/planner')}>Plan your target CGPA <Icon name="arrowRight" size={14} /></button>
          <button type="button" className="text-button" onClick={() => onNavigate('/guides')}>Read GGSIPU result guides <Icon name="arrowRight" size={14} /></button>
        </div>
      </section>
    </div>
  )
}
