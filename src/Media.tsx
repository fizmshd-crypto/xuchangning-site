import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { articles, categories, type Category } from './data/articles'
import { copy, cover, platforms, xhs, type Lang } from './data/site'
import { ZoomImage } from './Gallery'
import './media.css'

function ArticleList({ lang, filter }: { lang: Lang; filter: Category | 'all' }) {
  return <div className="article-grid">
    {articles.map((article, i) => {
      if (filter !== 'all' && filter !== article.category) return null
      const { title, summary } = article[lang]
      return <a key={article.href} href={article.href} target="_blank" rel="noopener noreferrer">
        <span className="number">{String(i + 1).padStart(2, '0')}</span>
        <span className="tag">{categories[article.category][lang]}</span>
        <div><h3>{title}</h3><p>{summary}</p></div>
        <span className="article-meta">
          <time dateTime={article.date.replaceAll('.', '-')}>{article.date}</time>
          <span className="flex items-center gap-1">
            {copy[lang].read}<ArrowUpRight size={18} />
          </span>
        </span>
      </a>
    })}
  </div>
}

type Sheet = { title: string; summary: string; href: string; date?: string; photo?: boolean }

function Folder({ index, lang, sheets, open, toggle }: {
  index: number
  lang: Lang
  sheets: Sheet[]
  open: boolean
  toggle: () => void
}) {
  const t = copy[lang]
  const platform = platforms[index]
  const [focused, focus] = useState<number>()
  const empty = !sheets.length

  return <div className={'folder' + (open ? ' open' : '') + (empty ? ' empty' : '')}>
    <button className="folder-trigger" aria-expanded={open} onClick={() => {
      focus(undefined)
      toggle()
    }}>
      <span className="folder-back" />
      <span className="folder-front" />
      <span className="folder-name">{platform[lang]}{empty && <small>{t.planned}</small>}</span>
    </button>
    {empty && <div className="coming">
      <p>{t.coming}</p>
      {open && <a target="_blank" rel="noopener noreferrer" href={platform.href}>{t.douyin}<ArrowUpRight size={15} /></a>}
    </div>}
    {sheets.map(({ title, summary, date, href, photo }, i) => {
      const active = open && focused === i
      const style = { '--slot': i - (sheets.length - 1) / 2, '--index': i } as CSSProperties
      return <article key={i} style={style} aria-hidden={!open}
        className={'sheet' + (active ? ' focused' : '')}
        onClick={e => {
          if (active && !(e.target as Element).closest('button, a, dialog')) focus(undefined)
        }}
        onPointerEnter={e => {
          if (open && !active && e.pointerType === 'mouse') focus(i)
        }}
        onPointerMove={e => {
          if (open && !active && e.pointerType === 'mouse' && (e.movementX || e.movementY)) focus(i)
        }}
        onPointerLeave={e => {
          if (e.pointerType === 'mouse' && active && !e.currentTarget.querySelector('dialog')) focus(undefined)
        }}>
        <button className="select-sheet" tabIndex={open ? 0 : -1} aria-label={title} aria-pressed={active}
          onClick={() => focus(i)} onFocus={e => { if (e.target.matches(':focus-visible')) focus(i) }} />
        <h3>{title}</h3>
        {photo && (active ? <ZoomImage lang={lang} image={cover} /> :
          <img src={cover.src} loading="lazy" decoding="async" alt="" />)}
        <p>{summary}</p>
        <div className="sheet-footer">
          {date && <time dateTime={date.replaceAll('.', '-')}>{date}</time>}
          {active && <a href={href} target="_blank" rel="noopener noreferrer">{t.details}<ArrowUpRight size={16} /></a>}
        </div>
      </article>
    })}
  </div>
}

export function Media({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const [channel, setChannel] = useState<number>()
  const folders: Sheet[][] = [
    articles.map(article => ({ ...article[lang], date: article.date, href: article.href })),
    [
      { title: t.profile, summary: t.focus, href: xhs },
      { title: cover[lang], summary: t.metrics, href: xhs, photo: true },
    ],
    [],
  ]

  useEffect(() => {
    if (channel === undefined) return
    function outside(event: MouseEvent) {
      if (!(event.target as Element).closest('.folder, .language, dialog')) setChannel(undefined)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') setChannel(undefined)
    }
    document.addEventListener('click', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('click', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [channel])

  return <section id="media" className="wrap block-section">
    <h2>{t.media}</h2>
    <div className="folders">
      {folders.map((sheets, i) => <Folder key={i} index={i} lang={lang} sheets={sheets}
        open={channel === i} toggle={() => setChannel(channel === i ? undefined : i)} />)}
      {channel !== undefined && <button className="round fold" aria-label={t.close}
        onClick={() => setChannel(undefined)}><X /></button>}
    </div>
    <div className="text-center">
      <a className="pill" href="/articles">{t.seeAll}<ArrowRight /></a>
    </div>
  </section>
}

export function Articles({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const active = (Object.keys(categories) as Category[]).filter(key =>
    articles.some(article => article.category === key))
  const filters: ('all' | Category)[] = ['all', ...active]
  return <main className="wrap library">
    <h1>{copy[lang].library}</h1>
    <div className="my-8 flex flex-wrap gap-2">
      {filters.map(key => <button key={key} className={'pill' + (filter === key ? ' dark' : '')}
        aria-pressed={filter === key} onClick={() => setFilter(key)}>
        {key === 'all' ? copy[lang].all : categories[key][lang]}
      </button>)}
    </div>
    <ArticleList lang={lang} filter={filter} />
  </main>
}
