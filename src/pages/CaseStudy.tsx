import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { projects, type Project } from '../data/portfolio'
import { Heading, Tags } from '../components/UI'
import { useMetadata } from '../components/Layout'
import Gallery from '../components/Gallery'

const sections = [
  ['overview', 'Project overview'], ['problem', 'Business problem'], ['dataset', 'Dataset overview'],
  ['preparation', 'Data preparation'], ['workflow', 'Analytical workflow'], ['implementation', 'Implementation'],
  ['visualization', 'Data visualization'], ['findings', 'Verified findings'], ['recommendations', 'Recommendations'],
  ['dashboards', 'Dashboard gallery'], ['resources', 'Resources'],
]

function Study({ project }: { project: Project }) {
  useMetadata(project.title + ' | YR Analytics', project.summary)
  const index = projects.indexOf(project)
  const previous = projects[index - 1]
  const next = projects[index + 1]
  const details = [
    ['problem', 'Business problem', project.problem],
    ['dataset', 'Dataset overview', project.dataset],
    ['preparation', 'Data cleaning & preparation', project.preparation],
    ['workflow', 'Analytical workflow', project.workflow],
    ['implementation', 'Technical implementation', project.implementation],
    ['visualization', 'Data visualization', project.visualization],
  ]
  return <div className="shell case-page">
    <Link to="/#projects" className="sub-link"><ArrowLeft size={17}/> All projects</Link>
    <div className="case-layout">
      <aside className="case-nav panel"><nav aria-label="Case study contents">{sections.map(([id, label]) => <a href={'#' + id} key={id}>{label}</a>)}</nav></aside>
      <div className="case-content">
        <header className="case-header" id="overview"><span className="eyebrow">{project.category}</span><h1>{project.title}</h1><p>{project.summary}</p><h2>Tools & technologies</h2><Tags values={project.tools}/></header>
        {project.metrics.length > 0 && <div className="case-metrics">{project.metrics.map(metric => <div className="panel" key={metric.name}><strong>{metric.format(metric.value)}</strong><span>{metric.name}</span><small>{metric.description}</small></div>)}</div>}
        <div className="case-details">{details.map(([id, title, detail]) => <section className="panel content-card" key={id} id={id}><h2>{title}</h2><p>{detail}</p></section>)}</div>
        {project.slug === 'ai-pharma' && <figure className="panel content-card"><figcaption><h2>Application architecture</h2></figcaption><div className="architecture"><div>Role-based dashboards</div><ArrowRight/><div>FastAPI</div><ArrowRight/><div>PostgreSQL records</div></div><div className="architecture"><div>FastAPI</div><ArrowRight/><div>FAISS retrieves context</div><ArrowRight/><div>GPT-4o-mini API generates response</div></div></figure>}
        <section id="findings" className="panel content-card"><h2>Verified findings</h2><ul className="highlights">{project.findings.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section id="recommendations" className="panel content-card"><h2>Business recommendations</h2><ul className="highlights">{project.recommendations.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section id="dashboards"><Heading label="VISUALIZATION" title="Dashboard Gallery"/>{project.pages.length ? <Gallery slug={project.slug}/> : <p>Dashboard exports are unavailable for this project.</p>}</section>
        <section id="resources" className="panel content-card"><h2>Project resources</h2>{project.github ? <a className="sub-link" href={project.github} target="_blank" rel="noreferrer">View on GitHub <ExternalLink size={16}/></a> : <p>A verified public repository link is unavailable.</p>}</section>
        <nav className="case-pagination" aria-label="Other case studies">{previous ? <Link to={'/projects/' + previous.slug}><ArrowLeft size={17}/><span><small>Previous project</small>{previous.title}</span></Link> : <Link to="/#projects"><ArrowLeft size={17}/><span>All projects</span></Link>}{next && <Link to={'/projects/' + next.slug}><span><small>Next project</small>{next.title}</span><ArrowRight size={17}/></Link>}</nav>
      </div>
    </div>
  </div>
}

export function NotFound() {
  useMetadata('Page not found | YR Analytics', 'Return to the portfolio to browse all case studies.')
  return <div className="shell section"><h1>Page not found</h1><Link className="sub-link" to="/#projects">Browse projects <ArrowRight size={16}/></Link></div>
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  return project ? <Study key={project.slug} project={project}/> : <NotFound/>
}
