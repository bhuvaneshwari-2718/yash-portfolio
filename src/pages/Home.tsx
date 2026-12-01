import { lazy, Suspense, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Brain, ChartNoAxesColumnIncreasing, Code2, Database, Github, GraduationCap, LayoutGrid, Linkedin, Mail, NotebookTabs, Target, TrendingUp, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { facts, number, percent, person, projects } from '../data/portfolio'
import { CountUp, Dashboard, Heading, ProjectVisual, Tags } from '../components/UI'
import { useMetadata } from '../components/Layout'
import { Resume, ResumePanel } from '../components/Resume'
import Deferred from '../components/Deferred'
import Showcase from '../components/Showcase'

const Lab = lazy(() => import('../components/Lab'))
const Gallery = lazy(() => import('../components/Gallery'))

const kpis = [
  { icon: Database, value: facts.reviews, format: (v: number) => number(Math.round(v)), label: 'Airbnb review records' },
  { icon: ChartNoAxesColumnIncreasing, value: facts.mrr, format: (v: number) => '$' + (v / 1000).toFixed(2) + 'K', label: 'December 2025 MRR analyzed' },
  { icon: TrendingUp, value: facts.mape, format: percent, label: 'Forecast MAPE · 6-month holdout' },
  { icon: LayoutGrid, value: projects.reduce((sum, project) => sum + project.pages.length, 0), format: (v: number) => number(Math.round(v)), label: 'Power BI dashboard pages' },
]

const skills = [
  [Code2, 'Programming', 'Python, SQL'],
  [ChartNoAxesColumnIncreasing, 'Python Libraries', 'Pandas, NumPy, Matplotlib, Seaborn'],
  [Database, 'Databases', 'MySQL, PostgreSQL'],
  [LayoutGrid, 'Business Intelligence', 'Power BI, DAX, Data Modeling, KPI Analysis'],
  [NotebookTabs, 'Microsoft Excel', 'VLOOKUP, XLOOKUP, Pivot Tables'],
  [Target, 'Data Analytics', 'Data Cleaning, EDA, ETL, Feature Engineering, Cohort Retention Analysis'],
  [TrendingUp, 'Forecasting', 'ARIMA, Time-Series Forecasting'],
  [Brain, 'Applied AI', 'FastAPI, FAISS, RAG'],
] as const

function Contact() {
  const [status, setStatus] = useState('')
  return <section id="contact" className="section">
    <div className="contact panel"><Heading label="GET IN TOUCH" title="Let's Turn Data Into Impact.">Open to data analyst opportunities and analytics collaborations.</Heading>
      <div className="contact-links"><a href={'mailto:' + person.email}><Mail size={20}/>{person.email}</a><a href={person.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20}/> LinkedIn <ArrowUpRight size={14}/></a><a href={person.github} target="_blank" rel="noreferrer"><Github size={20}/> GitHub <ArrowUpRight size={14}/></a></div>
      <div className="actions"><a className="button primary" href={'mailto:' + person.email}>Email me <ArrowRight size={18}/></a><button className="button secondary" onClick={async () => {
        try { await navigator.clipboard.writeText(person.email); setStatus('Email copied') }
        catch { setStatus('Copy the email address shown above.') }
      }}>Copy email</button></div><span role="status">{status}</span>
    </div>
  </section>
}

export default function Home() {
  const reduced = useReducedMotion()
  useMetadata('YR Analytics | Yashvanth Raj R', 'Data analyst portfolio featuring revenue intelligence, marketplace analytics, Power BI and applied AI.')
  return <>
    <section className="hero-zone" id="home">
      <div className="shell">
        <div className="hero">
          <motion.div className="hero-copy" initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
            <span className="eyebrow"><i/> DATA ANALYST · AI &amp; ML GRADUATE</span>
            <p className="hero-name">Hi, I’m {person.name}.</p>
            <h1>Turning Data Into<br/><em>Business Intelligence.</em></h1>
            <p className="hero-summary">Data Analyst with an AI &amp; ML engineering background, transforming complex datasets into actionable business insights through Python, SQL, Power BI, and predictive analytics.</p>
            <div className="actions"><Link className="button primary" to="/#projects">Explore Projects <ArrowRight size={18}/></Link><Resume download/></div>
            <div className="socials"><a className="icon-button" href={person.github} aria-label="GitHub profile" target="_blank" rel="noreferrer"><Github size={19}/></a><a className="icon-button" href={person.linkedin} aria-label="LinkedIn profile" target="_blank" rel="noreferrer"><Linkedin size={19}/></a></div>
          </motion.div>
          <Dashboard/>
        </div>
        <div className="kpi-grid">{kpis.map(({ icon: Icon, value, label, format }) => <div className="panel kpi" key={label}><span className="kpi-icon"><Icon size={23}/></span><div><strong><CountUp value={value} format={format}/></strong><span>{label}</span></div></div>)}</div>
      </div>
    </section>
    <div className="shell">
      <section className="section" id="projects">
        <div className="heading-row"><Heading label="FEATURED PROJECTS" title="Selected Projects">End-to-end analytics and AI projects built around business questions.</Heading><Link className="sub-link" to="/#lab">Explore the lab <ArrowDown size={15}/></Link></div>
        <div className="projects-grid">{projects.map((project, index) => <motion.article className={'project-card panel ' + (index === 0 ? 'flagship' : '')} key={project.slug} whileHover={reduced ? undefined : { y: -3 }}>
          <ProjectVisual project={project}/><div className="project-body"><span className="category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><ul className="highlights">{project.findings.slice(0, 2).map(finding => <li key={finding}>{finding}</li>)}</ul><Tags values={project.tools}/><Link className="sub-link" to={'/projects/' + project.slug}>View Case Study <ArrowUpRight size={17}/></Link>{project.github && <a className="sub-link project-github" href={project.github} target="_blank" rel="noreferrer" aria-label={project.short + " on GitHub"}><Github size={16}/> GitHub</a>}</div>
        </motion.article>)}</div>
      </section>
      <section className="section" id="lab"><Heading label="INTERACTIVE ANALYTICS" title="Analytics Lab">Compare project scope and explore the verified metrics behind each case study.</Heading><Deferred label="Analytics Lab"><Suspense fallback={<p>Loading Analytics Lab…</p>}><Lab/></Suspense></Deferred></section>
      <section className="section" id="gallery"><Heading label="BUSINESS INTELLIGENCE" title="Dashboard Gallery">Original SaaS report pages and portfolio previews for Airbnb and Zomato.</Heading><Deferred label="Dashboard Gallery"><Suspense fallback={<p>Loading gallery…</p>}><Gallery/></Suspense></Deferred></section>
      <section className="section" id="showcase"><Heading label="TECHNICAL SHOWCASE" title="SQL & Python">Explore how queries and analysis code can answer common business questions.</Heading><Showcase/></section>
      <section className="section" id="skills"><Heading label="TECHNICAL SKILLS" title="My Technical Toolkit">Data analysis, visualization, databases and applied AI.</Heading><div className="skills-grid">{skills.map(([Icon, title, description]) => <article className="panel skill" key={title}><Icon size={27}/><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="section" id="about"><div className="about panel"><div><Heading label="ABOUT ME" title="A Data Analyst focused on business decisions."/ ><p>I’m {person.name}, a Computer Science Engineering graduate specializing in Artificial Intelligence and Machine Learning. During my data analytics internship, I used SQL and Python to analyze business datasets and built Power BI dashboards and summaries. I’m interested in making complex data easier to understand and act on.</p></div><div className="monogram" aria-label="YR personal monogram">YR<span>.</span></div></div></section>
      <section className="section" id="experience"><Heading label="BACKGROUND" title="Experience & Education"/><div className="split">
        <article className="panel content-card"><h3>Work Experience</h3><ol className="timeline"><li><span>August 2026 – September 2026</span><h4>Data Analyst Intern · Sarva Sundarasanaa Academy</h4><p>Analyzed business datasets with SQL and Python, identified trends, compared category performance, and prepared Power BI dashboards and analytical summaries.</p></li><li><span>December 2023 – January 2024</span><h4>Cyber Security Intern · AGS Healthcare</h4><p>Analyzed system data using Microsoft Excel and supported cybersecurity reporting and visualizations.</p></li></ol></article>
        <article className="panel content-card"><GraduationCap className="accent"/><h3>Education</h3><h4>B.Tech — Computer Science Engineering</h4><p>Artificial Intelligence &amp; Machine Learning</p><p>Vels Institute of Science, Technology &amp; Advanced Studies</p><p>2021–2025 · CGPA 6.8</p></article>
      </div></section>
      <section className="section" id="credentials"><Heading label="CREDENTIALS" title="Certifications & Achievements"/><div className="split"><article className="panel content-card"><h3>Certifications</h3><ul className="credentials"><li><strong>Programming for Everybody (Python)</strong><span>University of Michigan · Coursera</span></li><li><strong>Linear Algebra for Machine Learning and Data Science</strong><span>DeepLearning.AI · Coursera</span></li><li><strong>AI &amp; ML Workshop</strong><span>Technobyte · IIT Madras</span></li></ul></article><article className="panel content-card"><Trophy className="accent"/><h3>First Prize</h3><p>Technical Paper Presentation on Emerging AI Trends</p><p>SIMATS Engineering</p></article></div></section>
      <ResumePanel/>
      <Contact/>
    </div>
  </>
}
