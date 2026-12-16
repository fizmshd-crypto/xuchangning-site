import { useEffect, useRef } from 'react'
import { ArrowRight, ChartNoAxesCombined, Clapperboard, Layers, PenLine, Workflow } from 'lucide-react'
import { copy, motto, portrait, skills, type Lang } from './data/site'
import './hero.css'

const icons = [Layers, ChartNoAxesCombined, PenLine, Workflow, Clapperboard]
const angles = [-144, -72, 72, 144, 0, -36, 36, 180]

function Seal() {
  return <svg className="seal" viewBox="0 0 100 100" role="img" aria-label={motto}>
    <defs><path id="ring" d="M50 14a36 36 0 1 1 0 72a36 36 0 1 1 0-72" /></defs>
    <text fontSize="16" fill="currentColor">
      <textPath href="#ring" textLength="224">{motto} · </textPath>
    </text>
    <path d="M50 34 Q52 48 66 50 Q52 52 50 66 Q48 52 34 50 Q48 48 50 34" />
  </svg>
}

function Orbit({ lang }: { lang: Lang }) {
  const orbit = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = orbit.current!
    const cards = Array.from(root.children) as HTMLElement[]
    const desktop = matchMedia('(min-width: 768px)')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0, last = 0, phase = 0, speed = 1, visible = false
    function draw(time: number) {
      const delta = Math.min(time - last, 50)
      last = time
      const hovering = root.matches(':hover') && !root.matches(':active')
      speed += ((hovering ? 0.08 : 1) - speed) * delta / 220
      if (!reduce.matches) phase += delta * speed * 2 * Math.PI / 34000
      cards.forEach((card, i) => {
        const angle = phase + angles[i] * Math.PI / 180
        const x = Math.sin(angle), depth = Math.cos(angle)
        const y = 30 * depth + x * 3 + (i >= skills.length ? 3 : 0)
        const layer = depth > 0 ? '30' : '10'
        if (card.style.zIndex !== layer) card.style.zIndex = layer
        card.style.opacity = String(0.91 + depth * 0.09)
        card.style.transform = `translate(-50%, -50%) translate3d(${x * 41}cqw, ${y}cqh, 0)
          perspective(620px) rotateY(${x * -32}deg) rotateZ(${x * 11}deg) scale(${1 + depth * 0.13})`
      })
      if (!reduce.matches) frame = requestAnimationFrame(draw)
    }
    function update() {
      cancelAnimationFrame(frame)
      if (!desktop.matches) cards.forEach(card => card.removeAttribute('style'))
      else if (visible) {
        last = performance.now()
        draw(last)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(root)
    desktop.addEventListener('change', update)
    reduce.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      desktop.removeEventListener('change', update)
      reduce.removeEventListener('change', update)
    }
  }, [])

  return <div className="orbit" ref={orbit}>
    {skills.map((skill, i) => {
      const Icon = icons[i]
      return <div key={skill.en} className="glass">
        <span><Icon size={18} strokeWidth={1.8} /></span>{skill[lang]}
      </div>
    })}
    <i aria-hidden="true" className="glass art moon" />
    <i aria-hidden="true" className="glass art paper" />
    <i aria-hidden="true" className="glass art folds" />
  </div>
}

export function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang]
  return <>
    <div className="wrap intro">
      <Seal />
      <h1>{t.name}</h1>
      <p>{t.subtitle}</p>
      <div className="flex justify-center gap-3 md:gap-4">
        <a className="pill dark" href="#experience">{t.view}<ArrowRight /></a>
        <a className="pill" href="#media">{t.media}</a>
      </div>
    </div>
    <div className="scene">
      <img className="portrait" src={portrait} alt={t.name} width="1024" height="1024" />
      <Orbit lang={lang} />
    </div>
  </>
}
