import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { articles, categories, type Category } from './data/articles'
import { copy, cover, platforms, xhs, type Lang } from './data/site'
import { ZoomImage } from './Gallery'
import './media.css'

function ArticleList({ lang, filter }: { lang: Lang; filter?: Category | 'all' }) {
  const library = filter !== undefined
  return <div className={library ? 'article-grid' : 'article-list'}>
    {articles.map((article, i) => {
      if (library ? filter !== 'all' && filter !== article.category : i >= 4) return null
      const { title, summary } = article[lang]
      return <a key={article.href} href={article.href} target="_blank" rel="noopener noreferrer">
        <span className="number">{String(i + 1).padStart(2, '0')}</span>
        {library && <span className="tag">{categories[article.category][lang]}</span>}
        <div><h3>{title}</h3><p>{summary}</p></div>
        <span className="article-meta">
          <time dateTime={article.date.replaceAll('.', '-')}>{article.date}</time>
          <span className="flex items-center gap-1">
            {library && copy[lang].read}<ArrowUpRight size={18} />
          </span>
        </span>
      </a>
    })}
  </div>
}

export function Media({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const [channel, setChannel] = useState(0)
  return <section id="media" className="wrap block-section">
    <h2>{t.media}</h2>
    <div className="media-layout">
      <div className="folders">
        {platforms.slice(0, 2).map((platform, i) => <button key={platform.href}
          aria-pressed={channel === i} onClick={() => setChannel(i)}>
          <span className="folder" aria-hidden="true">
            <i /><i /><i /><span />
          </span>
          {platform[lang]}
        </button>)}
      </div>
      <div aria-live="polite">
        {channel === 0 ? <>
          <ArticleList lang={lang} />
          <a className="pill mt-7" href="/articles">{t.seeAll}<ArrowRight /></a>
        </> : <div className="rednote">
          <ZoomImage lang={lang} image={cover} />
          <div>
            <p>{t.focus}</p>
            <h3>{cover[lang]}</h3>
            <p>{t.metrics}</p>
            <a href={xhs} target="_blank" rel="noopener noreferrer" className="pill dark mt-7">
              {t.profile}<ArrowUpRight />
            </a>
          </div>
        </div>}
      </div>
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
