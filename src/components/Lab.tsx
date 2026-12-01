import { useState } from 'react'
import { ChartNoAxesColumnIncreasing, RotateCcw } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { projects } from '../data/portfolio'

export default function Lab() {
  const [module, setModule] = useState(0)
  const [metricIndex, setMetricIndex] = useState(0)
  const reduced = useReducedMotion()
  const project = projects[module]
  const metric = project.metrics[metricIndex]
  const counts = project.metrics.filter(item => item.scale === 'count')
  const comparison = (metric.scale === 'count' ? counts : [metric]).map(item => ({ name: item.name, value: item.value, label: item.format(item.value) }))
  function selectModule(index: number) {
    setModule(index)
    setMetricIndex(0)
  }

  return <div className="lab panel">
    <div className="switches" aria-label="Analytics Lab modules">{projects.slice(0, 3).map((item, index) => <button key={item.slug} aria-pressed={module === index} onClick={() => selectModule(index)}>{['SaaS Revenue', 'Airbnb Marketplace', 'Restaurant Market'][index]}</button>)}</div>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={project.slug} initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: reduced ? 1 : 0 }} transition={{ duration: .14 }}>
        <div className="metric-select" aria-label="Select a metric">{project.metrics.map((item, index) => <button key={item.name} aria-pressed={index === metricIndex} onClick={() => setMetricIndex(index)}><span>{item.name}</span><strong>{item.format(item.value)}</strong></button>)}</div>
        <div className="lab-detail">
          <div><ChartNoAxesColumnIncreasing className="accent"/><h3>{metric.name}</h3><p aria-live="polite">{metric.description}</p><h4>Dataset overview</h4><p>{project.dataset}</p><p>{project.workflow}</p></div>
          <div className="chart" role="group" aria-label={comparison.map(item => item.name + ' ' + item.label).join(', ')}>
            <ResponsiveContainer width="100%" height={210}><BarChart data={comparison} margin={{ left: 0, top: 10, right: 8, bottom: 4 }} accessibilityLayer>
              <CartesianGrid vertical={false} stroke="var(--border)"/><XAxis dataKey="name" tick={false} axisLine={false}/><YAxis width={66} tickFormatter={value => metric.format(value)} tick={{ fill: 'var(--muted)', fontSize: 11 }}/><Tooltip cursor={{ fill: 'var(--border)' }} formatter={value => metric.format(Number(value))} contentStyle={{ background: 'var(--card)', borderColor: 'var(--border)', color: 'var(--text)' }} itemStyle={{ color: 'var(--accent)' }}/><Bar dataKey="value" name={metric.scale === 'count' ? 'Count' : metric.name} fill={project.color} radius={[5, 5, 0, 0]} maxBarSize={64} isAnimationActive={!reduced}/>
            </BarChart></ResponsiveContainer>
            <div className="chart-key">{comparison.map(item => <span key={item.name}>{item.name} <strong>{item.label}</strong></span>)}</div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
    <button className="button secondary small" onClick={() => selectModule(0)}><RotateCcw size={14}/> Reset lab</button>
  </div>
}
