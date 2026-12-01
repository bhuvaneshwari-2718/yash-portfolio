import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { Download } from 'lucide-react'
import { Link } from 'react-router-dom'

const resumeUrl = '/resume.pdf'
const ResumeAvailability = createContext<boolean | null>(null)

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [available, setAvailable] = useState<boolean | null>(null)
  useEffect(() => {
    const controller = new AbortController()
    fetch(resumeUrl, { method: 'HEAD', signal: controller.signal }).then(response => {
      setAvailable(response.ok && Boolean(response.headers.get('content-type')?.includes('application/pdf')))
    }).catch(() => { if (!controller.signal.aborted) setAvailable(false) })
    return () => controller.abort()
  }, [])
  return <ResumeAvailability.Provider value={available}>{children}</ResumeAvailability.Provider>
}

export function Resume({ download = false }: { download?: boolean }) {
  const available = useContext(ResumeAvailability)
  if (available && download) return <a className="button secondary" href={resumeUrl} download><Download size={16}/> Download Resume</a>
  return <Link className={'button ' + (download ? 'secondary' : 'primary')} to="/#resume"><Download size={16}/>{download ? 'Resume PDF' : 'Resume'}</Link>
}

export function ResumePanel() {
  const available = useContext(ResumeAvailability)
  return <div id="resume" className="panel resume-panel"><div><h3>Resume</h3><p>{available === null ? 'Checking PDF availability…' : available ? 'Open the original PDF or save a copy.' : 'The resume PDF is currently unavailable.'}</p></div>{available && <div className="actions"><a className="button secondary" href={resumeUrl} target="_blank" rel="noreferrer">View Resume</a><a className="button primary" href={resumeUrl} download><Download size={16}/> Download Resume</a></div>}</div>
}
