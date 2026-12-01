import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { person } from '../data/portfolio'
import { Resume } from './Resume'

const links = [['home', 'Home'], ['projects', 'Projects'], ['lab', 'Analytics Lab'], ['skills', 'Skills'], ['about', 'About'], ['contact', 'Contact']]

export function Header() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('yr-theme') === 'light' ? 'light' : 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('yr-theme', theme)
  }, [theme])
  useEffect(() => {
    const id = location.hash.slice(1)
    let timer = 0
    let attempts = 0
    function scroll() {
      const target = document.getElementById(id)
      if (target) { target.scrollIntoView(); return }
      if (++attempts < 25) timer = window.setTimeout(scroll, 40)
    }
    if (id) timer = window.setTimeout(scroll, 30)
    else window.scrollTo({ top: 0, behavior: 'instant' })
    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash])
  const active = location.pathname.startsWith('/projects/') ? 'projects' : location.hash.slice(1) || 'home'
  return <header className="site-header" onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); document.getElementById('menu-toggle')?.focus() } }}>
    <a href="#main" className="skip-link">Skip to content</a>
    <div className="shell navigation"><Link to="/#home" className="wordmark" onClick={() => setOpen(false)}><b>YR<span>.</span></b> Analytics</Link>
      <nav id="site-nav" className={open ? 'open' : ''} aria-label="Primary">{links.map(([id, label]) => <Link className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} key={id} to={'/#' + id} onClick={() => setOpen(false)}>{label}</Link>)}</nav>
      <div className="nav-actions"><button className="icon-button" aria-label={theme === 'dark' ? 'Use light theme' : 'Use dark theme'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button><Resume/><button id="menu-toggle" className="icon-button menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div>
    </div>
  </header>
}

export function Footer() {
  return <footer className="site-footer"><div className="shell"><Link to="/#home" className="wordmark"><b>YR<span>.</span></b> Analytics</Link><span>{person.name} · Data Analyst</span><Link to="/#home">Back to top ↑</Link></div></footer>
}

export function useMetadata(title: string, description: string) {
  useEffect(() => {
    document.title = title
    const tags = { 'meta[name="description"]': description, 'meta[property="og:title"]': title, 'meta[property="og:description"]': description }
    Object.entries(tags).forEach(([selector, value]) => document.querySelector(selector)?.setAttribute('content', value))
  }, [title, description])
}
