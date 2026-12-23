import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { articles, categories, type Category } from './data/articles'
import { copy, cover, platforms, xhs, type Lang } from './data/site'
import { Modal, ZoomImage } from './Gallery'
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

const channels = platforms.slice(0, 3)
const hoverFolders = matchMedia('(hover: hover) and (min-width: 851px)')

export function Media({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const [channel, setChannel] = useState<number>()
  const [reading, read] = useState<'profile' | 'note'>()
  const redNote = {
    profile: { title: t.profile, text: t.focus },
    note: { title: cover[lang], text: t.metrics },
  }
  const current = reading && redNote[reading]

  useEffect(() => {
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
  }, [])

  function showReading(key: 'profile' | 'note') {
    setChannel(undefined)
    read(key)
  }

  return <section id="media">
    <div className="section-head">
      <div><div className="eyebrow">03 // SELF-MEDIA</div><h2>{t.media}</h2></div>
      <div className="statement">{t.mediaLine}
        <div>{channels.map((platform, i) => <a key={platform.href} href={platform.href}
          target={i === 0 ? undefined : '_blank'} rel="noopener noreferrer">{platform[lang]}</a>)}</div>
      </div>
    </div>
    <div className="folders">
      {channels.map((platform, i) => {
        const active = channel === i
        const planned = platform.status === 'planned'
        const open = active && !planned
        const sheetProps = (n: number, count: number) => ({
          className: 'sheet', tabIndex: open ? 0 : -1, 'aria-hidden': !open,
          style: { '--slot': n - (count-1)/2, '--n': n } as CSSProperties,
        })
        return <div className={'folder' + (open ? ' open' : '')} key={platform.href}
          onPointerMove={e => {
            if (!active && !reading && hoverFolders.matches && e.pointerType === 'mouse') setChannel(i)
          }}
          onPointerLeave={e => {
            if (hoverFolders.matches && e.pointerType === 'mouse') setChannel(undefined)
          }}>
          <div className="folder-art">
            <div className="backplate" />
            <div className="paper-stack" />
            <button className="folder-trigger" aria-expanded={active}
              onClick={e => {
                if (open && hoverFolders.matches && (e.nativeEvent as PointerEvent).pointerType === 'mouse') {
                  if (i === 0) location.assign(platform.href)
                  else showReading('profile')
                } else setChannel(active ? undefined : i)
              }}>
              <span className="folder-label">0{i+1} / {i === 0 ? t.wechatTab : platform[lang]}</span>
              <span className="pocket">
                {i === 1 && <span className="memo"><img src="/assets/clock/04-paperclip.png" loading="lazy" decoding="async" alt="" /></span>}
                {planned && active && <span className="coming">{t.coming}</span>}
              </span>
              <strong>{i === 0 ? t.wechatTitle : platform[lang]}
                {planned && <span className="tag">{t.planned}</span>}
              </strong>
            </button>
            {i === 0 && articles.map((article, n) => <a key={article.href} {...sheetProps(n, articles.length)}
              href={article.href} target="_blank" rel="noopener noreferrer" onClick={() => setChannel(undefined)}>
              <small>{article.date} ↗</small>{article[lang].title}
            </a>)}
            {i === 1 && (['profile', 'note'] as const).map((key, n) =>
              <button key={key} {...sheetProps(n, 2)} onClick={() => showReading(key)}>
                <small>0{n+1} ↗</small>{redNote[key].title}
                {key === 'note' && open && <img src={cover.src} loading="lazy" decoding="async" alt="" />}
              </button>)}
          </div>
        </div>
      })}
    </div>
    <a className="archive-link" href="/articles">{t.seeAll} →</a>
    <div className="archive-foot"><span>ARCHIVE // 03 · {t.updates}</span><a href="#about">{t.down} ↓</a></div>
    {current && <Modal lang={lang} close={() => read(undefined)} label={current.title}>
      <div className="reading"><h3>{current.title}</h3>
        {reading === 'note' && <ZoomImage lang={lang} image={cover} />}
        <p>{current.text}</p>
        <a className="pill dark" href={xhs} target="_blank" rel="noopener noreferrer">{platforms[1][lang]} ↗</a>
      </div>
    </Modal>}
  </section>
}

export function Articles({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const active = (Object.keys(categories) as Category[]).filter(key =>
    articles.some(article => article.category === key))
  const filters: ('all' | Category)[] = ['all', ...active]
  return <main className="wrap library">
    <a href="/#media" className="eyebrow inline-flex items-center gap-2"><ArrowLeft size={16}/>{copy[lang].back}</a>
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
