import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { experiences } from './data/experiences'
import { copy, type Lang } from './data/site'
import { ImageArrows, Modal, ZoomImage } from './Gallery'
import { Method, Poster } from './Poster'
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

type WallProps = { index: number; lang: Lang; select: (next: number) => void }

function CaseStudy({ index: current, lang, close, select }: WallProps & { close: () => void }) {
  const job = experiences[current]
  const company = (step: number) => experiences[(current + step + 4) % 4][lang].title.split(' · ')[0]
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
        <span className="case-date"><b>0{current + 1} //</b> {job.date}</span>
        <h3>{content.title}</h3>
        <dl className="kpis">
          {content.kpis.map(([value, label]) => <div key={label}>
            <dt>{label}</dt>
            <dd>{value.replace('+', '')}{value.endsWith('+') && <em>+</em>}</dd>
          </div>)}
        </dl>
        <div className="my-4 flex flex-wrap gap-2">
          {content.tags.map(tag => <span key={tag} className="skill">[ {tag} ]</span>)}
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
    <div className="case-switch">
      <button onClick={() => select(current - 1)}><ArrowLeft />{t.prevJob}{lang === 'zh' ? '：' : ' '}{company(-1)}</button>
      <button onClick={() => select(current + 1)}>{t.nextJob}{lang === 'zh' ? '：' : ' '}{company(1)}<ArrowRight /></button>
    </div>
  </Modal>
}

export function Experiences({ lang, index, select }: WallProps) {
  const t = copy[lang]
  const [open, setOpen] = useState(false)
  const track = useRef<HTMLDivElement>(null)
  const motion = useRef({
    position: 0, dragged: false, wheelTime: 0, wheelDelta: 0,
    drag: null as null | { id: number; x: number; last: number; time: number; speed: number; start: number; width: number },
  }).current

  useEffect(() => {
    const columns = Array.from(track.current!.children) as HTMLElement[]
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0, last = performance.now()
    function draw(now: number) {
      const delta = index - motion.position
      if (!motion.drag) {
        if (reduced.matches || Math.abs(delta) < .001) motion.position = index
        else motion.position += delta * (1 - Math.exp(-Math.min(now - last, 60) / 92))
      }
      last = now
      columns.forEach((col, i) => {
        const d = i - 2 - motion.position
        const depth = Math.abs(d)
        if (depth > 3.1) {
          col.style.visibility = 'hidden'
          return
        }
        col.style.visibility = ''
        col.style.transform = `translateX(${d * (105 + 1.7*d*d)}%) perspective(1800px) rotateY(${-d * 17}deg)
          scale(${1 + .042 * d*d}, ${1 + .032 * d*d})`
        col.style.opacity = String(Math.max(0, Math.min(1, 3.1 - depth)))
      })
      if (motion.drag || motion.position !== index) frame = requestAnimationFrame(draw)
    }
    const row = track.current!
    function start() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }
    draw(last)
    row.addEventListener('pointerdown', start)
    return () => {
      cancelAnimationFrame(frame)
      row.removeEventListener('pointerdown', start)
    }
  }, [index, motion])

  function drag(e: PointerEvent<HTMLDivElement>) {
    const origin = motion.drag
    if (!origin || origin.id !== e.pointerId) return
    const dx = e.clientX - origin.x
    if (Math.abs(dx) > 6) motion.dragged = true
    if (!motion.dragged) return
    const dt = Math.max(1, e.timeStamp - origin.time)
    origin.speed = .35 * origin.speed + .65 * (origin.last - e.clientX) / dt
    origin.last = e.clientX
    origin.time = e.timeStamp
    motion.position = Math.min(3.14, Math.max(-.14, origin.start - dx / origin.width))
  }

  function finish(e: PointerEvent<HTMLDivElement>) {
    const origin = motion.drag
    if (!origin || origin.id !== e.pointerId) return
    motion.drag = null
    if (!motion.dragged || e.type !== 'pointerup') return
    const momentum = e.timeStamp - origin.time < 95 ? origin.speed * 160 / origin.width : 0
    select(Math.max(0, Math.min(3, Math.round(motion.position + Math.max(-.8, Math.min(.8, momentum))))))
  }

  const job = experiences[index]
  return <section className="wall" aria-label={t.experience}
    onWheel={e => {
      if (open || e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      if (e.timeStamp - motion.wheelTime > 180 || motion.wheelDelta * e.deltaX < 0) motion.wheelDelta = 0
      motion.wheelTime = e.timeStamp
      if (Math.abs(motion.wheelDelta) >= 35) return
      motion.wheelDelta += e.deltaX
      if (Math.abs(motion.wheelDelta) >= 35) select(index + Math.sign(e.deltaX))
    }}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        select(index + (e.key === 'ArrowLeft' ? -1 : 1))
      }
    }}>
    <div className="track" ref={track}
      onPointerDown={e => {
        if (e.button !== 0 || !e.isPrimary) return
        const handle = (e.target as Element).closest('button') ?? e.currentTarget
        handle.setPointerCapture(e.pointerId)
        motion.dragged = false
        motion.drag = { id: e.pointerId, x: e.clientX, last: e.clientX, time: e.timeStamp,
          speed: 0, start: motion.position, width: (e.currentTarget.firstElementChild as HTMLElement).offsetWidth }
      }}
      onPointerMove={drag} onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}>
      {Array.from({ length: 8 }, (_, i) => {
        const slot = i - 2
        const id = (slot + 4) % 4
        const centered = slot === index
        // Keep one copy of each case visible, with a type collage on the outer edge.
        const first = index < 2 ? index - 1 : index - 2
        return <div className="column" key={i}>
          <Method index={(i+5)%6} lang={lang}/>
          {slot < first || slot >= first + 4 ? <div className="mount collage" aria-hidden="true"><b>{t.experience}</b></div> :
            <button className="mount poster" tabIndex={centered ? 0 : -1} aria-hidden={!centered}
              onClick={e => {
                if (e.detail && motion.dragged) return
                if (centered) setOpen(true)
                else select(id)
              }}>
              <Poster index={id} lang={lang} />
            </button>}
          <Method index={6 + (i+4)%6} lang={lang}/>
        </div>
      })}
    </div>
    <div className="controls">
      <div className="count">( 0{index+1} / 04 )<small>{t.drag}</small></div>
      <div className="current-job" aria-live="polite">
        <h2>{job[lang].title.split(' · ')[0].replace('婚恋','')} · {job.poster[lang]}</h2>
        <p>{job[lang].cardLines.join(' · ')}</p>
      </div>
      <button className="round" aria-label={t.previous} onClick={() => select(index - 1)}><ChevronLeft /></button>
      <button className="round" aria-label={t.next} onClick={() => select(index + 1)}><ChevronRight /></button>
      <button className="pill dark" onClick={() => setOpen(true)}>{t.expand}<ArrowUpRight /></button>
    </div>
    {open && <CaseStudy key={index} lang={lang} index={index} select={select} close={() => setOpen(false)} />}
  </section>
}
