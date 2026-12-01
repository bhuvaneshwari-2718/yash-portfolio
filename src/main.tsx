import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import './styles.css'
import { Footer, Header } from './components/Layout'
import { ResumeProvider } from './components/Resume'
import Home from './pages/Home'
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const NotFound = lazy(() => import('./pages/CaseStudy').then(module => ({ default: module.NotFound })))

createRoot(document.getElementById('root')!).render(
  <StrictMode><MotionConfig reducedMotion="user"><BrowserRouter><ResumeProvider>
    <Header/>
    <main id="main" tabIndex={-1}><Suspense fallback={<p className="shell">Loading page…</p>}><Routes>
      <Route path="/" element={<Home/>}/><Route path="/projects/:slug" element={<CaseStudy/>}/><Route path="*" element={<NotFound/>}/>
    </Routes></Suspense></main>
    <Footer/>
  </ResumeProvider></BrowserRouter></MotionConfig></StrictMode>,
)
