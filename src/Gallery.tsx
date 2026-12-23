import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { copy, type Lang } from './data/site'

type Picture = { src: string; zh: string; en: string }

export function Modal({ children, close, label, lang, fullscreen = false, move }: {
  children: ReactNode
  close: () => void
  label: string
  lang: Lang
  fullscreen?: boolean
  move?: (step: number) => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef(0)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  return <dialog ref={dialog} className={fullscreen ? 'lightbox' : 'detail'}
    aria-label={label} onCancel={e => { e.preventDefault(); e.stopPropagation(); close() }}
    onClick={e => { if (e.target === e.currentTarget) close() }}
    onKeyDown={e => {
      e.stopPropagation()
      if (e.key === 'ArrowLeft') move?.(-1)
      if (e.key === 'ArrowRight') move?.(1)
    }}
    onTouchStart={e => { start.current = e.touches[0].clientX }}
    onTouchEnd={e => {
      e.stopPropagation()
      const distance = start.current - e.changedTouches[0].clientX
      if (Math.abs(distance) > 60) move?.(Math.sign(distance))
    }}>
    <button className="round close" aria-label={copy[lang].close} onClick={close}><X /></button>
    {children}
  </dialog>
}

export function ImageArrows({ lang, move }: { lang: Lang; move: (step: number) => void }) {
  return <>
    <button className="round prev" aria-label={copy[lang].prevImage} onClick={() => move(-1)}><ChevronLeft /></button>
    <button className="round next" aria-label={copy[lang].nextImage} onClick={() => move(1)}><ChevronRight /></button>
  </>
}

export function ZoomImage({ image, lang, move }: { image: Picture; lang: Lang; move?: (step: number) => void }) {
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(false)
  if (!image.src.trim()) return null
  const picture = <img src={image.src} alt={image[lang]} loading="lazy" decoding="async" />
  return <>
    <button className="thumbnail" aria-label={copy[lang].zoom + ' · ' + image[lang]}
      onClick={() => { setZoom(false); setOpen(true) }}>
      {picture}<ZoomIn size={18} />
    </button>
    {open && <Modal fullscreen label={image[lang]} lang={lang} close={() => setOpen(false)} move={move}>
      <div className="viewer" key={image.src} onClick={e => {
        if (e.currentTarget === e.target) setOpen(false)
      }}>
        <button className={zoom ? 'enlarged' : ''} aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
          {picture}
        </button>
      </div>
      {move && <ImageArrows lang={lang} move={move} />}
    </Modal>}
  </>
}
