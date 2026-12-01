import { describe, expect, it } from 'vitest'
import { facts, gallery, projects } from '../data/portfolio'

describe('portfolio content', () => {
  it('keeps the requested project order and stable case study routes', () => {
    expect(projects.map(project => project.slug)).toEqual(['saas-analytics', 'airbnb-analytics', 'zomato-analytics', 'ai-pharma'])
  })

  it('uses the supplied SaaS values and separates forecast evaluation from reporting month', () => {
    const metrics = projects[0].metrics
    expect(metrics.map(metric => metric.format(metric.value))).toEqual(['$96,360', '3,316', '75,880', '5,200', '3.50%', '1.34%'])
    expect(metrics[0].description).toContain('December 2025')
    expect(metrics[5].description).toContain('six-month holdout')
  })

  it('preserves the supplied marketplace totals and twelve distinct gallery entries', () => {
    expect(facts.reviews).toBe(990152)
    expect(projects.slice(0, 3).map(project => project.pages.length)).toEqual([5, 3, 4])
    expect(new Set(gallery.map(entry => entry.id)).size).toBe(12)
  })
})
