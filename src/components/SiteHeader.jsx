import { useState } from 'react'
import Icon from './Icons.jsx'

const navigation = [
  { path: '/', label: 'CGPA calculator', icon: 'calculator' },
  { path: '/sgpa-calculator', label: 'Course-wise SGPA', icon: 'graduation' },
  { path: '/planner', label: 'Eligibility & target planner', icon: 'target' },
  { path: '/attendance', label: 'Attendance planner', icon: 'calendar' },
  { path: '/guides', label: 'Exam & result guides', icon: 'bookOpen' },
  { path: '/student-support', label: 'Student support', icon: 'shieldCheck' },
]

export default function SiteHeader({ route, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function go(path) {
    onNavigate(path)
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          href="/"
          className="brand"
          onClick={(event) => {
            event.preventDefault()
            go('/')
          }}
          aria-label="IPU Student Utility Hub home"
        >
          <span className="brand-mark">i</span>
          <span className="brand-copy">
            <span className="brand-name">IPU Student Utility Hub</span>
            <span className="brand-caption">Independent student tools</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className={`nav-link ${route === item.path ? 'active' : ''}`}
              onClick={(event) => {
                event.preventDefault()
                go(item.path)
              }}
              aria-current={route === item.path ? 'page' : undefined}
            >
              <Icon name={item.icon} size={16} />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <span className="header-status"><span /> Free tools</span>
          <button
            type="button"
            className="icon-button mobile-menu-button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className={`mobile-nav-link ${route === item.path ? 'active' : ''}`}
              onClick={(event) => {
                event.preventDefault()
                go(item.path)
              }}
            >
              <Icon name={item.icon} size={17} />
              <span>{item.label}</span>
              <Icon name="arrowRight" size={16} />
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
