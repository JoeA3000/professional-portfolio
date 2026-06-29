/**
 * App.tsx
 * =======
 * Top-level app: mounts the Canvas with the Garage scene, and renders an
 * HTML NavOverlay OUTSIDE the Canvas with three buttons that drive the
 * camera between named views.
 *
 * Install (if not already): npm install @react-three/postprocessing postprocessing
 */

import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Garage, type GarageView } from './components/garage/Garage'
import { Modal } from './components/modal/Modal'
import { ResumeContent } from './components/modal/ResumeContent'
import { ExperienceContent } from './components/modal/ExperienceContent'
import './App.css'

// Matches the GSAP camera tween duration in Garage.tsx's CameraRig --
// the modal appears just as the camera settles into PC/SUMMARY framing
// rather than popping up mid-flight.
const CAMERA_TRANSITION_MS = 1600

export default function App() {
  const [view, setView] = useState<GarageView>('HOME')
  const [modalOpen, setModalOpen] = useState(false)
  // Tracks whether the camera has settled on PC/SUMMARY -- once true, the
  // reopen indicator can show (after the modal itself is dismissed).
  const [settled, setSettled] = useState(false)

  function handleViewChange(next: GarageView) {
    setView(next)
    setModalOpen(false)
    setSettled(false)
    if (next === 'PC' || next === 'SUMMARY') {
      setTimeout(() => {
        setModalOpen(true)
        setSettled(true)
      }, CAMERA_TRANSITION_MS)
    }
  }

  // True only when there's actually content to reopen: camera has settled
  // on a content view, AND the modal is currently closed.
  const showReopenIndicator = settled && !modalOpen && (view === 'PC' || view === 'SUMMARY')

  return (
    <div className="app-root">
      <Canvas
        shadows={false}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        camera={{ fov: 50, near: 0.1, far: 100 }}
      >
        <Suspense fallback={null}>
          <Garage view={view} />
        </Suspense>
      </Canvas>

      {showReopenIndicator && (
        <button
          className="reopen-indicator"
          onClick={() => setModalOpen(true)}
          aria-label={`Reopen ${view === 'PC' ? 'Resume' : 'Experience'}`}
        >
          <span className="reopen-indicator-pulse" />
          <span className="reopen-indicator-label">
            View {view === 'PC' ? 'Resume' : 'Experience'}
          </span>
        </button>
      )}

      <nav className="nav-overlay">
        <button
          className={view === 'PC' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => handleViewChange('PC')}
        >
          Resume
        </button>

        <button
          className={view === 'HOME' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => handleViewChange('HOME')}
        >
          Home
        </button>

        <button
          className={view === 'SUMMARY' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => handleViewChange('SUMMARY')}
        >
          Experience
        </button>
      </nav>

      <Modal open={modalOpen && view === 'PC'} onClose={() => setModalOpen(false)} title="Resume">
        <ResumeContent />
      </Modal>

      <Modal open={modalOpen && view === 'SUMMARY'} onClose={() => setModalOpen(false)} title="Experience">
        <ExperienceContent />
      </Modal>
    </div>
  )
}