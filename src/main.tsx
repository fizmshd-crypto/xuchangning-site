import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight } from 'lucide-react'
import { copy, languages, navigation, type Lang } from './data/site'
import { Hero } from './Hero'
import { Experiences } from './Experiences'
import { Articles, Media } from './Media'
import { About } from './Contact'
import './style.css'

const library = /^\/articles\/?$/.test(location.pathname)

function Header({ lang, setLang, workReady }: { lang: Lang; setLang: (lang: Lang) => void; workReady: boolean }) {
  const t = copy[lang]
  const [active, setActive] = useState(library ? 'media' : '')
  useEffect(() => {
    if (library) return
    const sections = navigation.map(({ id }) => document.getElementById(id)!)
    function update() {
      setActive(sections.findLast(el =>
        el.getBoundingClientRect().top <= (el.id === 'experience' ? .5 : innerHeight * .35))?.id ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  const base = library ? '/' : ''
  return <header>
    <a className="brand" href={library ? '/' : '#home'} aria-label={t.name}><b>许</b><span>{t.name}</span></a>
    <nav>{navigation.map(item => <a key={item.id} href={base + '#' + item.id}
      aria-current={active === item.id && (item.id !== 'experience' || workReady) ? 'location' : undefined}>{item[lang]}</a>)}</nav>
    <div className="tools">
      <div className="language">
        <button aria-pressed={lang === 'zh'} onClick={() => setLang('zh')}>{languages.zh}</button>/
        <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>{languages.en}</button>
      </div>
      <a href={base + '#contact'} className="pill dark">{t.contact}<ArrowUpRight /></a>
    </div>
  </header>
}

const sweepDistance = '450svh'
const dialStart = .01
const sweepStart = .78
const stride = .42

function Showcase({ lang, onReady }: { lang: Lang; onReady: (ready: boolean) => void }) {
  const stage = useRef<HTMLDivElement>(null)
  const workStart = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [scrollHour, setScrollHour] = useState<number | null>(null)
  useEffect(() => {
    const el = stage.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const wall = el.querySelector<HTMLElement>('.reveal')!
    const sweep = el.querySelector<HTMLElement>('.sweep')!
    const clock = el.querySelector<HTMLElement>('.landing')!
    const hand = clock.querySelector<HTMLElement>('.hand')!
    wall.inert = true
    let p = 0, target = 0, wallProgress = 0
    let frame = 0, last = 0

    function draw(now: number) {
      frame = 0
      const dt = last ? Math.min(64, now - last) : 1000 / 60
      const delta = target - p
      const next = reduce.matches || Math.abs(delta) < .00005
        ? target : p + delta * (1 - Math.pow(.89, dt * .06))
      // Show twelve o'clock at the handoff even on a fast flick.
      const crosses = (stop: number) => (p - stop) * (next - stop) < 0
      if (!reduce.matches && crosses(sweepStart)) p = sweepStart
      else if (!reduce.matches && crosses(dialStart)) p = dialStart
      else p = next

      const phase = p < dialStart ? 'idle' : p <= sweepStart ? 'dial' : p < 1 ? 'sweep' : 'work'
      const complete = phase === 'work'
      const preview = phase === 'sweep'
      const dialAngle = Math.min(1, (p - dialStart) / (sweepStart - dialStart)) * 360
      if (phase === 'idle') {
        hand.style.removeProperty('--scroll-angle')
        setScrollHour(null)
      } else {
        hand.style.setProperty('--scroll-angle', dialAngle + 'deg')
        setScrollHour(Math.round(dialAngle / 30) % 12)
      }

      const turn = preview ? (p - sweepStart) / (1 - sweepStart) : 0
      const wiping = preview && !reduce.matches
      const angle = turn * 360
      const exit = Math.min(1, Math.max(0, (wallProgress - 3.5 * stride) * 1.65))
      const feather = Math.min(2, angle, 360 - angle)
      wall.style.maskImage = wiping
        ? `conic-gradient(at 50% var(--axis), transparent, black ${feather}deg, black ${angle}deg, transparent 0)`
        : ''
      wall.style.visibility = preview || complete ? 'visible' : 'hidden'
      wall.style.opacity = String(complete ? 1 - exit : wiping ? 1 : turn)
      wall.style.transform = exit && !reduce.matches ? 'scale(' + (1 - exit * .16) + ')' : ''
      sweep.hidden = !wiping
      if (wiping) sweep.style.transform = 'rotate(' + angle + 'deg)'
      clock.style.visibility = complete ? 'hidden' : ''
      clock.inert = preview || complete
      const locked = !complete
      if (wall.inert !== locked) {
        wall.inert = locked
        onReady(complete)
      }
      if (complete) setIndex(Math.min(3, Math.round(wallProgress / stride)))
      if (p !== target) {
        last = now
        frame = requestAnimationFrame(draw)
      } else last = 0
    }
    function update() {
      const boundary = workStart.current!.offsetTop
      target = Math.max(0, Math.min(1, scrollY / boundary))
      // Anchor and phase boundaries can land between physical scroll pixels.
      for (const stop of [dialStart, sweepStart, 1]) {
        if (Math.abs(scrollY - boundary * stop) <= .5) target = stop
      }
      wallProgress = Math.max(0, (scrollY - boundary) / el.offsetHeight)
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function shortcut(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (!(event.target instanceof Element && event.target.closest('a[href="#experience"]'))) return
      const start = workStart.current!.offsetTop * sweepStart
      if (scrollY >= start || reduce.matches) return
      // Skip the dial, then let the native anchor smoothly scroll the remaining distance.
      p = sweepStart
      window.scrollTo({ top: start, behavior: 'instant' })
      update()
    }
    update()
    document.addEventListener('click', shortcut)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    reduce.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('click', shortcut)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      reduce.removeEventListener('change', update)
    }
  }, [onReady])
  function select(next: number) {
    const target = (next + 4) % 4
    window.scrollTo({ top: workStart.current!.offsetTop + stage.current!.offsetHeight * target * stride, behavior: 'instant' })
    setIndex(target)
  }
  return <section id="home" style={{ height: `calc(${sweepDistance} + ${(1 + stride * 3.5) * 100}dvh)` }}>
    <div id="experience" ref={workStart} style={{ top: sweepDistance }} />
    <div className="stage" ref={stage}>
      <Hero lang={lang} scrollHour={scrollHour} />
      <div className="reveal"><Experiences lang={lang} index={index} select={select} /></div>
      <div className="sweep" hidden />
    </div>
  </section>
}

function App() {
  const [workReady, setWorkReady] = useState(false)
  const [lang, setLang] = useState<Lang>(() => {
    try { return localStorage.getItem('lang') === 'en' ? 'en' : 'zh' }
    catch { return 'zh' }
  })
  useEffect(() => {
    if (library) return
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('entered', entry.isIntersecting)
    }, { threshold: .08 })
    document.querySelectorAll('.folders, .bento').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  const t = copy[lang]
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = library ? t.library + ' · ' + t.name : t.name
    document.querySelector('meta[name="description"]')!.setAttribute('content', library ? t.library : t.subtitle)
    try { localStorage.setItem('lang', lang) } catch { /* Storage may be disabled. */ }
  }, [lang, t])

  return <>
    <Header lang={lang} setLang={setLang} workReady={workReady} />
    {library ? <Articles lang={lang} /> : <>
      <main>
        <Showcase lang={lang} onReady={setWorkReady} />
        <Media lang={lang} />
        <About lang={lang} />
      </main>
    </>}
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
