import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowLeft, ArrowUpRight, Menu, X } from 'lucide-react'
import { copy, copyright, languages, navigation, type Lang } from './data/site'
import { Hero } from './Hero'
import { Experiences } from './Experiences'
import { Articles, Media } from './Media'
import { About, Contact } from './Contact'
import './style.css'

const library = /^\/articles\/?$/.test(location.pathname)

function Header({ lang, setLang }: { lang: Lang; setLang: (lang: Lang) => void }) {
  const t = copy[lang]
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function update() {
      setScrolled(scrollY > 24)
      if (!library) {
        const current = navigation.findLast(({ id }) =>
          document.getElementById(id)!.getBoundingClientRect().top <= innerHeight * 0.35)
        setActive(current?.id ?? 'home')
      }
    }
    function dismiss(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('keydown', dismiss)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('keydown', dismiss)
    }
  }, [])

  return <header className={scrolled || open ? 'solid' : ''} onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
  }}>
    <div className="wrap relative flex h-full items-center justify-between">
      <a className="brand" href={library ? '/' : '#home'} onClick={() => setOpen(false)}>{t.name}</a>
      {!library && <nav id="nav" className={open ? 'expanded' : ''}>
        {navigation.map(item => <a key={item.id} href={'#' + item.id}
          aria-current={active === item.id ? 'location' : undefined}
          onClick={() => setOpen(false)}>{item[lang]}</a>)}
      </nav>}
      <div className="flex items-center gap-3 md:gap-5">
        <div className="language">
          <button aria-pressed={lang === 'zh'} onClick={() => setLang('zh')}>{languages.zh}</button>
          <span>/</span>
          <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>{languages.en}</button>
        </div>
        {library ? <a className="pill dark" href="/"><ArrowLeft />{t.back}</a> :
          <><a href="#contact" className="pill dark" onClick={() => setOpen(false)}>{t.contact}<ArrowUpRight /></a>
            <button className="md:hidden" aria-label={t.menu} aria-controls="nav"
              aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></>}
      </div>
    </div>
  </header>
}

function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try { return localStorage.getItem('lang') === 'en' ? 'en' : 'zh' }
    catch { return 'zh' }
  })
  const t = copy[lang]
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = library ? t.library + ' · ' + t.name : t.name
    document.querySelector('meta[name="description"]')!.setAttribute('content', library ? t.library : t.subtitle)
    try { localStorage.setItem('lang', lang) } catch { /* Storage may be disabled. */ }
  }, [lang, t])

  return <>
    <Header lang={lang} setLang={setLang} />
    {library ? <Articles lang={lang} /> : <>
      <main>
        <section id="home">
          <Hero lang={lang} />
          <div className="wrap hero-foot">
            <span>{copyright} {t.name}</span>
            <a href="#experience" className="flex items-center gap-2"><ArrowDown size={17} />{t.scroll}</a>
            <span>{t.space}</span>
          </div>
        </section>
        <Experiences lang={lang} />
        <Media lang={lang} />
        <About lang={lang} />
      </main>
      <Contact lang={lang} />
    </>}
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
