import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Photo } from '../data'
import { Img } from './ui'

/** Accessible full-screen viewer with previous/next, keyboard and swipe support. */
export function Lightbox({ photos, index, onChange, onClose }: { photos: Photo[]; index: number | null; onChange: (i: number) => void; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const open = index !== null
  const go = (d: number) => index !== null && onChange((index + d + photos.length) % photos.length)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'Tab') {
        const focusables = document.querySelectorAll<HTMLElement>('.lightbox button')
        const first = focusables[0], last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      opener?.focus()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index])

  const photo = index !== null ? photos[index] : null
  return createPortal(
    <AnimatePresence>
      {photo && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={e => { if (e.target === e.currentTarget) onClose() }}
          onTouchStart={e => { touchX.current = e.touches[0].clientX }}
          onTouchEnd={e => {
            if (touchX.current === null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
            touchX.current = null
          }}
        >
          <div className="lb-top">
            <span aria-live="polite">{index! + 1} / {photos.length}</span>
            <button ref={closeRef} className="lb-btn" onClick={onClose} aria-label="Close photo viewer"><X /></button>
          </div>
          <div className="lb-stage" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
            <button className="lb-btn lb-prev" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft /></button>
            <AnimatePresence mode="wait">
              <motion.div key={photo.src} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.3 }}>
                <Img name={photo.src} alt={photo.alt} sizes="100vw" priority />
              </motion.div>
            </AnimatePresence>
            <button className="lb-btn lb-next" onClick={() => go(1)} aria-label="Next photo"><ChevronRight /></button>
          </div>
          <p className="lb-caption"><small>{photo.category}</small>{photo.alt}</p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
