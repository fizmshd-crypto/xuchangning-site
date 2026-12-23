import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { clockItems } from './data/clockItems'
import { copy, type Lang } from './data/site'
import './hero.css'

function LocalTime() {
  const [date, setDate] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setDate(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return <time>Local time, {date.toTimeString().slice(0, 8)}</time>
}

export function Hero({ lang, scrollHour }: { lang: Lang; scrollHour: number | null }) {
  const t = copy[lang]
  const [idleHour, setHour] = useState(0)
  const paused = scrollHour !== null
  const hour = scrollHour ?? idleHour
  const dial = useRef<HTMLDivElement>(null)
  const hand = useRef<HTMLDivElement>(null)
  const motion = useRef({ angle: 0, target: 0, lastInput: performance.now() }).current
  function aim(angle: number) {
    if (paused) return
    motion.target = angle
    motion.lastInput = performance.now()
  }
  useEffect(() => {
    if (paused) {
      motion.angle = motion.target = 0
      hand.current!.style.removeProperty('--idle-angle')
      setHour(0)
      return
    }
    motion.lastInput = performance.now()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0, last = performance.now(), selected = -1
    function follow(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return
      const rect = dial.current!.getBoundingClientRect()
      const dx = e.clientX - rect.left - rect.width / 2
      const dy = e.clientY - rect.top - rect.height / 2
      const item = (e.target as Element).closest<HTMLElement>('[data-hour]')
      if (item) aim(Number(item.dataset.hour) * 30)
      else if (Math.hypot(dx, dy) > 8) aim(Math.atan2(dx, -dy) * 180 / Math.PI)
    }
    function tick(now: number) {
      const dt = Math.min(60, now - last)
      last = now
      if (!reduced.matches && now - motion.lastInput > 3000) motion.target += dt * .009
      const delta = motion.target - motion.angle
      const difference = delta - Math.round(delta / 360) * 360
      if (Math.abs(difference) > .001 || selected < 0) {
        motion.angle += difference * (reduced.matches ? 1 : 1 - Math.exp(-dt / 85))
        hand.current!.style.setProperty('--idle-angle', motion.angle + 'deg')
        const index = (Math.round(motion.angle / 30) % 12 + 12) % 12
        if (selected !== index) { selected = index; setHour(index) }
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    window.addEventListener('pointermove', follow)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', follow)
    }
  }, [paused, motion])

  const item = clockItems[hour]
  return <div className="landing">
    <h1><span>{lang === 'zh' ? '许' : 'Xu '}</span>{lang === 'zh' ? '长宁' : 'Changning'}</h1>
    <div className="profile-word" aria-hidden="true">Pro<span>file</span></div>
    <div className="clock" ref={dial}>
      <div className="face">
        <svg viewBox="0 0 300 300" aria-hidden="true">
          {Array.from({length: 60}, (_, i) => <path key={i} transform={`rotate(${6*i} 150 150)`}
            d={i % 5 ? 'M150 0v4' : 'M150 0v9'} strokeWidth={i % 5 ? .8 : 1.5}
            stroke={i % 5 ? '#b8c0cd' : '#677387'} />)}
        </svg>
        <div className="hand" ref={hand} />
        <div className="hub" />
        <div className="engraving">CLOCK // XCN</div>
        <p key={item.hour + lang}>{item.quote[lang]}<small lang="en">{item.caption}</small></p>
      </div>
      {clockItems.map(({hour: h, title, images, badgeTag, target, actionType}, i) => {
        const Tag = actionType === 'scroll' ? 'a' : 'button'
        return <Tag key={h} data-hour={h} href={target || undefined} aria-label={title[lang]}
          className={'object' + (hour === i ? ' selected' : '')}
          style={{ '--angle': i * 30 + 'deg', animationDelay: i * 45 + 'ms' } as CSSProperties}
          onClick={() => aim(i * 30)} onFocus={() => aim(i * 30)}>
          <span className="artifact">
            {images.map(src => <img key={src} src={src} alt="" draggable={false} decoding="async" />)}
          </span>
          {badgeTag && <span className="badge">[ {badgeTag[lang]} ]</span>}
        </Tag>
      })}
    </div>
    <div className="positioning">{t.subtitle}<span>{t.practice}</span></div>
    <a className="explore" href="#experience"><LocalTime />{t.scroll} ↓</a>
  </div>
}
