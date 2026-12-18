import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { copy, motto, orbitCards, portrait, type Lang } from './data/site'
import { OrbitIcon } from './OrbitIcon'
import './hero.css'

// Keep every label readable when the orbit is stationary.
const stillDesktop = [[0, 86], [28, 75], [34.5, 51], [32, 27], [-32, 27], [-34.5, 51], [-28, 75]]
const stillMobile = [[-16, 91], [16, 90], [30, 75], [25, 60], [-25, 61], [-30, 76]]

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
    const cards = root.querySelectorAll<HTMLElement>('.satellite')
    const desktop = matchMedia('(min-width: 768px)')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0, last = 0, phase = 0, speed = 1, visible = false
    function draw(time: number) {
      const delta = Math.min(time - last, 50)
      last = time
      const wide = desktop.matches
      const count = wide ? cards.length : cards.length - 1
      const hovering = wide && root.matches(':hover')
      speed += ((hovering ? 0.08 : 1) - speed) * delta / 220
      phase += delta * speed * 2 * Math.PI / 29800
      for (let i = 0; i < count; i++) {
        const card = cards[i]
        if (reduce.matches) {
          const [x, y] = (wide ? stillDesktop : stillMobile)[i]
          card.classList.remove('distant')
          card.style.zIndex = '21'
          card.style.opacity = '1'
          card.style.transform = `translate(-50%, -50%) translate(${x}cqw, ${y}cqh) rotate(${x / 8}deg)`
          continue
        }
        const angle = phase + i * 2 * Math.PI / count
        const x = Math.sin(angle), depth = Math.cos(angle)
        // Lift the outer edges only. Both center crossings stay below the chin.
        const front = depth >= 0
        const lift = x ** 10
        const center = 70 + 16 * Math.max(0, depth)
        const y = wide ? center * (1 - lift) + (44 + 55 * depth) * lift : 74 + 15 * depth
        const z = depth * (wide ? 13 : 8)
        const radius = (wide ? 38.5 : 34) / (1 - z / 95)
        const layer = String((front ? 21 : 19) + Math.round(depth * 9))
        if (card.style.zIndex !== layer) card.style.zIndex = layer
        card.classList.toggle('distant', depth < -.28)
        card.style.opacity = String(1 + Math.min(0, depth) * .28)
        card.style.transform = `translate(-50%, -50%) translate(${x * radius}cqw, ${y}cqh)
          perspective(95cqw) translateZ(${z}cqw)
          rotateY(${x * (wide ? 52 : 41)}deg) rotateZ(${x * 6}deg) rotateX(${depth * 5}deg)`
      }
      if (!reduce.matches) frame = requestAnimationFrame(draw)
    }
    function update() {
      cancelAnimationFrame(frame)
      if (visible) {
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
    <img className="portrait" src={portrait} alt={copy[lang].name} width="1024" height="1024" />
    {orbitCards.map(card => <div className="satellite" key={card.icon}>
      <div className="glass">
        <OrbitIcon name={card.icon} />
        {'value' in card
          ? <span className="metric"><strong>{card.value[lang]}</strong>{card[lang]}</span>
          : <span>{card[lang]}<small>{card.subtitle[lang]}</small></span>}
      </div>
    </div>)}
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
      <Orbit lang={lang} />
    </div>
  </>
}
