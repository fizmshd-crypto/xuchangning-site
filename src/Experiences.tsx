import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { experiences, type Experience } from './data/experiences'
import { copy, type Lang } from './data/site'
import { ImageArrows, Modal, ZoomImage } from './Gallery'
import './experience.css'

function CaseStudy({ job, lang, close }: { job: Experience; lang: Lang; close: () => void }) {
  const t = copy[lang]
  const content = job[lang]
  const { gallery, stats } = job
  const [index, setIndex] = useState(0)
  const move = gallery.length > 1
    ? (step: number) => setIndex(i => (i + step + gallery.length) % gallery.length)
    : undefined

  return <Modal lang={lang} close={close} label={content.title} move={move}>
    <div className="case-layout">
      <div className="gallery">
        <div className="slides">
          <ZoomImage image={gallery[index]} lang={lang} move={move} />
          {move && <ImageArrows lang={lang} move={move} />}
        </div>
        <p className="caption" aria-live="polite">{gallery[index][lang]}</p>
        {stats ? <>
          <div className="grid grid-cols-3 gap-2">
            {stats[lang].map(stat => <strong key={stat}>{stat}</strong>)}
          </div>
          <small>{t.note}</small>
        </> : <div className="flex flex-wrap justify-center">
          {gallery.map((pic, i) => <button key={pic.src} className="dot" aria-current={index === i}
            aria-label={pic[lang]} onClick={() => setIndex(i)} />)}
        </div>}
      </div>
      <article className="review">
        <span className="tag">{job.date}</span>
        <h3>{content.title}</h3>
        <strong className="highlight">{content.headline}</strong>
        <h4>{t.work}</h4>
        {content.work.map(([title, text]) => <p key={title}><strong>{title}</strong>{text}</p>)}
        <h4>{t.results}</h4>
        <ul className="list-disc pl-4">
          {content.results.map(result => <li key={result}>
            {result.split('**').map((part, i) => i % 2 ? <b key={i}>{part}</b> : part)}
          </li>)}
        </ul>
      </article>
    </div>
  </Modal>
}

export function Experiences({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const [selected, select] = useState<Experience>()
  const track = useRef<HTMLDivElement>(null)
  const tween = useRef(0)

  function step(direction: number) {
    const animation = track.current!.getAnimations()[0]
    const duration = Number(animation.effect!.getTiming().duration)
    const interval = duration / experiences.length
    const from = Number(animation.currentTime) % duration + duration
    const target = (Math.round(from / interval) + direction) * interval
    cancelAnimationFrame(tween.current)
    const start = performance.now()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    function advance(time: number) {
      const progress = reduced ? 1 : Math.min(1, (time - start) / 400)
      animation.currentTime = target + (from - target) * (1 - progress) ** 3
      if (progress < 1) tween.current = requestAnimationFrame(advance)
    }
    advance(start)
  }

  return <section id="experience" className="block-section">
    <div className="wrap flex items-center justify-between gap-2">
      <h2>{t.experience}</h2>
      <div className="flex gap-2">
        <button className="round" aria-label={t.previous} onClick={() => step(-1)}><ArrowLeft /></button>
        <button className="round" aria-label={t.next} onClick={() => step(1)}><ArrowRight /></button>
      </div>
    </div>
    <div className="carousel">
      <div className="track" ref={track}>
        {[experiences.at(-1)!, ...experiences, ...experiences].map((job, i) => {
          const content = job[lang]
          const duplicate = i === 0 || i > experiences.length
          return <button key={i} className="job" aria-hidden={duplicate} tabIndex={duplicate ? -1 : 0}
            onFocus={e => {
              if (!e.currentTarget.matches(':focus-visible')) return
              const animation = track.current!.getAnimations()[0]
              animation.currentTime = Number(animation.effect!.getTiming().duration) * (i - 1) / experiences.length
            }}
            onClick={() => select(job)}>
            <span className="job-meta"><span className="tag">{job.date}</span>{content.title}</span>
            <strong>{content.headline}</strong>
            <span className="flex flex-wrap gap-2">
              {content.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
            </span>
            <span className="summary">
              <span>{content.description}</span>
              <span className="pill dark">{t.expand}<ArrowRight /></span>
            </span>
          </button>
        })}
      </div>
    </div>
    {selected && <CaseStudy job={selected} lang={lang} close={() => select(undefined)} />}
  </section>
}
