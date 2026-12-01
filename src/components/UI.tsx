import { useEffect, useState, type ReactNode } from 'react'
import { ArrowUpRight, BarChart3, Database, Gauge, LayoutGrid, TrendingUp, Users } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { projects, type Project } from '../data/portfolio'

export function Heading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <header className="section-heading"><span className="eyebrow">{label}</span><h2>{title}</h2>{children && <p>{children}</p>}</header>
}

export function Tags({ values }: { values: string[] }) {
  return <ul className="tags" aria-label="Technologies">{values.map(value => <li key={value}>{value}</li>)}</ul>
}

export function CountUp({ value, format }: { value: number; format: (value: number) => string }) {
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(value)
  useEffect(() => {
    if (reduced) return
    let frame = 0
    const start = performance.now()
    const tick = (time: number) => {
      const progress = Math.min((time - start) / 725, 1)
      setShown(value * (1 - (1 - progress) ** 3))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, reduced])
  return <><span aria-hidden="true">{format(shown)}</span><span className="sr-only">{format(value)}</span></>
}

const icons = [TrendingUp, Users, Database, Gauge]
const featured = [0, 1, 4, 5]
const volumes = projects[0].metrics.filter(metric => metric.scale === 'count').sort((a, b) => b.value - a.value)
export function Dashboard() {
  const reduced = useReducedMotion()
  return <motion.div className="dashboard" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} aria-label="Revenue intelligence dashboard preview">
    <div className="dashboard-top"><div className="dashboard-mark"><BarChart3 size={19}/></div><div><strong>Revenue Intelligence</strong><small>SaaS performance overview</small></div><span className="period"><i/> DEC 2025</span></div>
    <div className="dash-metrics">{featured.map((index, i) => {
      const metric = projects[0].metrics[index]
      const Icon = icons[i]
      return <div className="dash-metric" key={metric.name}><Icon size={15}/><span>{['Monthly recurring revenue', 'Subscribers', 'Basic plan churn', 'Forecast MAPE'][i]}</span><strong>{index === 0 ? '$96.36K' : metric.format(metric.value)}</strong>{index === 5 && <small>6-month holdout</small>}</div>
    })}</div>
    <div className="dash-plot"><div className="plot-heading"><div><strong>Project scale</strong><small>Verified dataset counts</small></div><LayoutGrid size={16}/></div>
      {volumes.map(metric => <div className="meter" key={metric.name}><div><span>{metric.name}</span><strong>{metric.format(metric.value)}</strong></div><div className="track"><span style={{ width: metric.value / projects[0].metrics[2].value * 100 + '%' }}/></div></div>)}
    </div>
    <div className="dashboard-foot"><span><i/> VERIFIED PROJECT METRICS</span><span>PORTFOLIO PREVIEW <ArrowUpRight size={12}/></span></div>
  </motion.div>
}

export function ProjectVisual({ project, index = 0 }: { project: Project; index?: number }) {
  const metric = project.metrics[index % project.metrics.length]
  const value = metric?.format(metric.value) ?? 'RAG'
  return <div className="project-visual" style={{ '--project-accent': project.color } as React.CSSProperties}>
    <BarChart3 size={23}/><strong>{value}</strong><span>{metric?.name ?? 'Application architecture'}</span>
  </div>
}
