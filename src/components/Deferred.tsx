import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function Deferred({ children, label }: { children: ReactNode; label: string }) {
  const target = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (visible || !target.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true)
    }, { rootMargin: '240px' })
    observer.observe(target.current)
    return () => observer.disconnect()
  }, [visible])
  return <div ref={target} style={visible ? undefined : { minHeight: 140 }}>{visible ? children : <span className="sr-only">{label}</span>}</div>
}
