import Icon from './Icons.jsx'

const footerLinks = [
  { path: '/about', label: 'About us' },
  { path: '/privacy', label: 'Privacy policy' },
  { path: '/disclaimer', label: 'Disclaimer' },
]

export default function SiteFooter({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <a
            href="/"
            className="brand footer-brand"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/')
            }}
          >
            <span className="brand-mark">i</span>
            <span className="brand-copy">
              <span className="brand-name">IPU Student Utility Hub</span>
              <span className="brand-caption">Learn. Calculate. Plan.</span>
            </span>
          </a>
          <p>Independent tools to make everyday academic calculations and student checklists a little clearer.</p>
        </div>

        <div className="footer-column">
          <span className="footer-heading">Explore</span>
          <a href="/" onClick={(event) => { event.preventDefault(); onNavigate('/') }}>CGPA / SGPA calculator</a>
          <a href="/sgpa-calculator" onClick={(event) => { event.preventDefault(); onNavigate('/sgpa-calculator') }}>Course-wise SGPA calculator</a>
          <a href="/planner" onClick={(event) => { event.preventDefault(); onNavigate('/planner') }}>Target planner</a>
          <a href="/promotion-checker" onClick={(event) => { event.preventDefault(); onNavigate('/promotion-checker') }}>Promotion credit checker</a>
          <a href="/attendance" onClick={(event) => { event.preventDefault(); onNavigate('/attendance') }}>Attendance planner</a>
          <a href="/guides" onClick={(event) => { event.preventDefault(); onNavigate('/guides') }}>Exam & result guides</a>
          <a href="/student-support" onClick={(event) => { event.preventDefault(); onNavigate('/student-support') }}>Student support desk</a>
          <a href="/resources" onClick={(event) => { event.preventDefault(); onNavigate('/resources') }}>Official student links</a>
        </div>

        <div className="footer-column">
          <span className="footer-heading">Information</span>
          {footerLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              onClick={(event) => {
                event.preventDefault()
                onNavigate(link.path)
              }}
            >
              {link.label}
            </a>
          ))}
          <a href="https://www.ipu.ac.in/" target="_blank" rel="noreferrer">
            Official GGSIPU website <Icon name="external" size={13} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© IPU Student Utility Hub. Independent & student-led.</span>
        <span className="footer-privacy"><Icon name="lock" size={13} /> Calculations stay in your browser</span>
      </div>
    </footer>
  )
}
