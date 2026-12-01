import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { gallery, number, facts, projects } from '../data/portfolio'


function Preview({ entry, eager = false }: { entry: (typeof gallery)[number]; eager?: boolean }) {
  if (entry.image) return <img className="gallery-image" src={entry.image} alt={entry.title + ' Power BI report page'} loading={eager ? 'eager' : 'lazy'} width={1440} height={822}/>
  const values = entry.project.short === 'Airbnb'
    ? [number(facts.listings) + ' listings', 'Price segments', number(facts.reviews) + ' reviews']
    : [number(facts.restaurants) + ' restaurants', '≈444 votes', 'Cuisine & services', '≥3.5 rating']
  return <div className="project-visual" style={{ '--project-accent': entry.project.color } as React.CSSProperties}><strong>{values[entry.index]}</strong><span>{entry.description}</span></div>
}

export default function Gallery({ slug }: { slug?: string }) {
  const [filter, setFilter] = useState(slug ?? 'all')
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const entries = gallery.filter(entry => filter === 'all' || entry.project.slug === filter)
  const active = selected === null ? undefined : entries[selected]
  useEffect(() => {
    const modal = dialog.current
    if (active && modal && !modal.open) modal.showModal()
    if (!active && modal?.open) modal.close()
  }, [active])

  function move(direction: number) {
    setSelected(index => index === null ? null : (index + direction + entries.length) % entries.length)
  }

  return <>
    {!slug && <div className="switches" aria-label="Filter dashboard gallery">{['all', ...projects.filter(p => p.pages.length).map(p => p.slug)].map(value => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value === 'all' ? 'All dashboards' : projects.find(p => p.slug === value)?.short}</button>)}</div>}
    <div className="gallery-grid">{entries.map((entry, index) => <button className="gallery-card panel" key={entry.id} onClick={event => { opener.current = event.currentTarget; setSelected(index) }}>
      <Preview entry={entry}/><span className="gallery-caption"><span><strong>{entry.title}</strong><small>{entry.project.short} · {entry.image ? "Power BI export" : "Portfolio preview"}</small></span><Maximize2 size={16}/></span>
    </button>)}</div>
    <dialog ref={dialog} className="gallery-modal panel" aria-labelledby="gallery-title" onClose={() => { setSelected(null); opener.current?.focus() }} onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1) }
    }}>
      {active && <>
        <div className="gallery-caption"><div><span className="eyebrow">{active.image ? "POWER BI EXPORT" : "PORTFOLIO PREVIEW"}</span><h3 id="gallery-title">{active.title}</h3></div><button className="icon-button" aria-label="Close preview" onClick={() => dialog.current?.close()}><X/></button></div>
        <Preview entry={active} eager/>
        <p>{active.description}</p>{active.image && <a className="sub-link" href={active.image} target="_blank" rel="noreferrer">Open full-size image</a>}
        <div className="gallery-caption"><button className="button secondary" onClick={() => move(-1)} aria-label="Previous dashboard"><ChevronLeft/> Previous</button><span aria-live="polite">{(selected ?? 0) + 1} / {entries.length}</span><button className="button secondary" onClick={() => move(1)} aria-label="Next dashboard">Next <ChevronRight/></button></div>
      </>}
    </dialog>
  </>
}
