import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { experiences, type Experience } from './data/experiences'
import { copy, type Lang } from './data/site'
import { ImageArrows, Modal, ZoomImage } from './Gallery'
import './experience.css'

function splitCaption(text: string): [string, string?] {
  const bracket = text.match(/^(.*?)（([^）]+)）$/)
  if (bracket) return [bracket[1].trim(), bracket[2].trim()]
  const parts = text.split(' · ')
  const metricIndex = parts.findIndex((p, i) => i > 0 && /\d/.test(p))
  if (metricIndex > 0) {
    return [parts.slice(0, metricIndex).join(' · '), parts.slice(metricIndex).join(' · ')]
  }
  return [text]
}

function CaseStudy({ job, lang, close }: { job: Experience; lang: Lang; close: () => void }) {
  const t = copy[lang]
  const content = job[lang]
  const { gallery } = job
  const [index, setIndex] = useState(0)
  const image = gallery[index]
  const [captionTitle, captionMetrics] = splitCaption(image[lang])
  const move = gallery.length > 1
    ? (step: number) => setIndex(i => (i + step + gallery.length) % gallery.length)
    : undefined

  return <Modal lang={lang} close={close} label={content.title} move={move}>
    <div className="case-layout">
      <div className="gallery">
        <div className={'videoFrame' in image ? 'slides video-frame' : 'slides'}>
          <ZoomImage image={image} lang={lang} move={move} />
          {move && <ImageArrows lang={lang} move={move} />}
        </div>
        <div className="caption" aria-live="polite">
          <span>{captionTitle}</span>
          {captionMetrics && <span className="caption-metrics">{captionMetrics}</span>}
        </div>
        {move ? <div className="flex flex-wrap justify-center">
          {gallery.map((pic, i) => <button key={pic.src} className="dot" aria-current={index === i}
            aria-label={pic[lang]} onClick={() => setIndex(i)} />)}
        </div> : <small>{t.note}</small>}
      </div>
      <article className="review">
        <span className="case-date">{job.date}</span>
        <h3>{content.title}</h3>
        <dl className="kpis">
          {content.kpis.map(([value, label]) => <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>)}
        </dl>
        <div className="my-4 flex flex-wrap gap-2">
          {content.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
        </div>
        <p>{content.description}</p>
        <h4>{t.results}</h4>
        <ul className="list-disc pl-4">
          {content.results.map(result => <li key={result}>
            {result.split('**').map((part, i) => i % 2 ? <b key={i}>{part}</b> : part)}
          </li>)}
        </ul>
        <h4>{t.work}</h4>
        {content.work.map(([title, text]) => <p key={title}><strong>{title}</strong>{text}</p>)}
      </article>
    </div>
  </Modal>
}

export function Experiences({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const [selected, select] = useState<Experience>()
  const track = useRef<HTMLDivElement>(null)
  const motion = useRef({
    position: 0, target: null as number | null, resume: 0,
    keyboard: false, modal: false, dragged: false,
    drag: null as { id: number; x: number; y: number; start: number; width: number } | null,
  }).current

  function pause() {
    motion.resume = performance.now() + 1500
  }

  function step(direction: number) {
    if (motion.drag) return
    pause()
    motion.target = Math.round(motion.target ?? motion.position) + direction
  }

  useEffect(() => {
    const row = track.current!
    const stage = row.parentElement!
    const mouse = matchMedia('(any-hover: hover)')
    const cards = Array.from(row.children) as HTMLButtonElement[]
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let last = 0, frame = 0, painted = NaN

    function draw(now: number) {
      const dt = Math.min(50, now - last)
      last = now
      if (motion.target !== null) {
        const remaining = motion.target - motion.position
        if (reduced.matches || Math.abs(remaining) < .001) {
          motion.position = motion.target
          motion.target = null
        } else motion.position += remaining * (1 - Math.exp(-dt / 82))
      } else if (!reduced.matches && !motion.drag && !motion.keyboard && !motion.modal &&
        now > motion.resume && !(mouse.matches && stage.matches(':hover'))) {
        motion.position += dt / 10500 * Math.min(1, (now - motion.resume) / 550)
      }
      if (painted !== motion.position) {
        painted = motion.position
        cards.forEach((card, i) => {
          // Wrap only at the invisible back of the ring.
          const offset = i - painted
          const d = offset - Math.round(offset / cards.length) * cards.length
          const distance = Math.abs(d)
          const scale = 1 - distance * .115
          const layer = String(10 - Math.round(distance * 4))
          if (card.style.zIndex !== layer) card.style.zIndex = layer
          const tabIndex = Math.round(d) === 0 ? 0 : -1
          if (card.tabIndex !== tabIndex) card.tabIndex = tabIndex
          const pointer = distance > 1.88 ? 'none' : ''
          if (card.style.pointerEvents !== pointer) card.style.pointerEvents = pointer
          card.style.opacity = String(Math.min(1 - distance * .12, (2 - distance) * 1.8))
          card.style.transform = `translateX(${d * (112 - 6 * distance)}%) perspective(850px)
            rotateY(${-d * 27}deg) scale(${scale})`
        })
      }
      frame = requestAnimationFrame(draw)
    }

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) {
        last = performance.now()
        motion.resume = last + 1500
        draw(last)
      }
    })
    observer.observe(row)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [motion])

  function drag(e: PointerEvent<HTMLDivElement>) {
    const origin = motion.drag
    if (!origin || origin.id !== e.pointerId) return
    const dx = e.clientX - origin.x
    if (Math.hypot(dx, e.clientY - origin.y) > 6) motion.dragged = true
    if (motion.dragged) motion.position = origin.start - dx / origin.width
  }

  function finish(e: PointerEvent<HTMLDivElement>) {
    if (motion.drag?.id !== e.pointerId) return
    if (e.type === 'pointerup') drag(e)
    if (motion.dragged) motion.target = Math.round(motion.position)
    motion.drag = null
    pause()
  }

  return <section id="experience" className="block-section">
    <h2 className="wrap">{t.experience}</h2>
    <div className="carousel"
      onPointerLeave={pause}
      onFocus={e => { motion.keyboard = e.target.matches(':focus-visible') }}
      onBlur={() => { motion.keyboard = false; pause() }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          step(e.key === 'ArrowLeft' ? -1 : 1)
        }
      }}>
      <button className="round" aria-label={t.previous} onClick={() => step(-1)}><ArrowLeft /></button>
      <div className="track" ref={track}
        onPointerDown={e => {
          if (e.button !== 0 || !e.isPrimary) return
          const handle = (e.target as Element).closest('button') ?? e.currentTarget
          handle.setPointerCapture(e.pointerId)
          motion.target = null
          motion.dragged = false
          motion.drag = {
            id: e.pointerId, x: e.clientX, y: e.clientY, start: motion.position,
            width: (e.currentTarget.firstElementChild as HTMLElement).offsetWidth * 1.06,
          }
        }}
        onPointerMove={drag} onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}>
        {experiences.map(job => {
          const content = job[lang]
          return <button key={job.date} className="job" onClick={e => {
            if (e.detail && motion.dragged) return
            motion.modal = true
            select(job)
          }}>
            <span className="tag job-date">{job.date}</span>
            <div className="job-body">
              <span className="job-meta">{content.title}</span>
              <span className="job-rule" aria-hidden="true" />
              <strong className="job-headline">
                {content.cardLines.map(line => <span key={line}>{line}</span>)}
              </strong>
            </div>
            <span className="pill dark">{t.expand}<ArrowRight /></span>
          </button>
        })}
      </div>
      <button className="round" aria-label={t.next} onClick={() => step(1)}><ArrowRight /></button>
    </div>
    {selected && <CaseStudy job={selected} lang={lang} close={() => {
      motion.modal = false
      pause()
      select(undefined)
    }} />}
  </section>
}
