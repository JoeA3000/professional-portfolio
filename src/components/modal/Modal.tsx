/**
 * Modal.tsx
 * =========
 * Shared overlay modal for the Resume and Experience views. Appears as a
 * fade/scale-in centered overlay, closes on backdrop click or the X button.
 */

import { useEffect } from 'react'
import './Modal.css'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  // Close on Escape key.
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="modal-backdrop"
      onClick={onClose} // backdrop click closes
    >
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()} // clicks inside don't bubble to backdrop
      >
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="modal-content">{children}</div>
      </div>
    </div>
  )
}