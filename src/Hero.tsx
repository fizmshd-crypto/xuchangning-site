import { useEffect, useRef } from 'react'
import { ArrowRight, ChartNoAxesCombined, Clapperboard, Layers, PenLine, Workflow } from 'lucide-react'
import { copy, motto, portrait, skills, type Lang } from './data/site'
import './hero.css'

const icons = [Layers, ChartNoAxesCombined, PenLine, Workflow, Clapperboard]
// Each pair is the starting longitude and height band on the cylinder.
const slots = [
  [-25, 0], [-10, 1], [45, 1], [138, 0], [-132, 2],
  [-49, 2], [37, 2], [60, 0], [-105, 0], [-115, 1], [171, 1],
]
const prints = ['ridge', 'moon', 'paper', 'arcade', 'dunes', 'shutters']

function Seal() {
  return <svg className="seal" viewBox="0 0 100 100" role="img" aria-label={motto}>
    <defs><path id="ring" d="M14 50a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" /></defs>
    <text fontSize="15.5" fill="currentColor">
      <textPath href="#ring" textLength="222">{motto} · </textPath>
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
      const hovering = root.matches(':hover')
      speed += ((hovering ? 0.08 : 1) - speed) * delta / 220
      phase = reduce.matches ? 0 : phase + delta * speed * 2 * Math.PI / 29800
      cards.forEach((card, i) => {
        const [longitude, band] = slots[i]
        const angle = phase + longitude * Math.PI / 180
        const x = Math.sin(angle), depth = Math.cos(angle)
        const y = [14, 41, 67][band] + depth * [-4, 11, 12][band] + x * 3
        const z = depth * 13
        const radius = 33 / (1 - z / 95)
        const layer = String(20 + Math.round(depth * 10))
        if (card.style.zIndex !== layer) card.style.zIndex = layer
        card.style.opacity = String(0.84 + depth * 0.16)
        card.style.transform = `translate(-50%, -50%) translate(${x * radius}cqw, ${y}cqh)
          perspective(95cqw) translateZ(${z}cqw)
          rotateY(${x * 61}deg) rotateZ(${x * 10}deg) rotateX(${depth * 5}deg)`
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
    {prints.map(print => <i aria-hidden="true" key={print} className={'glass art ' + print} />)}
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
      <svg aria-hidden="true" className="absolute size-0">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </svg>
      <Orbit lang={lang} />
    </div>
  </>
}
