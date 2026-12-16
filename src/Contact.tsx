import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight, Copy, Mail } from 'lucide-react'
import { copy, copyright, email, platforms, qr, wechat, type Lang } from './data/site'
import { ZoomImage } from './Gallery'

export function About({ lang }: { lang: Lang }) {
  const t = copy[lang]
  return <section id="about" className="wrap block-section">
    <h2>{t.about}</h2>
    <div className="mt-10 grid gap-10 md:grid-cols-12">
      <div className="md:col-span-5">
        <h3>{t.abilities}</h3>
        {t.strengths.map(([title, text]) => <div className="strength" key={title}>
          <h4>{title}</h4><p>{text}</p>
        </div>)}
      </div>
      <div className="journey md:col-span-7">
        <h3>{t.journey}</h3>
        {t.story.map(p => <p key={p}>{p}</p>)}
        <blockquote>{t.quote}</blockquote>
      </div>
    </div>
  </section>
}

export function Contact({ lang }: { lang: Lang }) {
  const [state, setState] = useState<'copy' | 'copied' | 'failed'>('copy')
  const t = copy[lang]
  useEffect(() => {
    if (state === 'copy') return
    const timer = setTimeout(() => setState('copy'), 2400)
    return () => clearTimeout(timer)
  }, [state])

  async function copyId() {
    try {
      await navigator.clipboard.writeText(wechat)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  return <footer id="contact">
    <div className="wrap">
      <h2>{t.contact}</h2>
      <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-14">
        <div>
          <h3>{t.offers}</h3>
          <ul className="list-disc space-y-3 pl-4 marker:text-stone-400">
            {t.opportunities.map(offer => <li key={offer}>{offer}</li>)}
          </ul>
        </div>
        <div>
          <h3>{t.socials}</h3>
          {platforms.map(p => <a key={p.href} className="social" href={p.href} target="_blank" rel="noopener noreferrer">
            {p[lang]}<ArrowUpRight size={15} /><span className="tag">{t[p.status]}</span>
          </a>)}
        </div>
        <div className="direct">
          <h3>{t.direct}</h3>
          <div className="flex items-center gap-4">
            <ZoomImage lang={lang} image={qr} />
            <div>
              <p>{t.wechat} · <span className="select-all">{wechat}</span></p>
              <button className="mt-2 flex items-center gap-2 text-sm" onClick={copyId} aria-live="polite">
                <Copy size={14} />{t[state]}
              </button>
            </div>
          </div>
          <a className="mt-6 flex items-center gap-2" href={'mailto:' + email}><Mail size={16} />{email}</a>
          <small>{t.emailNote}</small>
        </div>
      </div>
      <div className="copyright">
        <span>{copyright} {t.name}</span>
        <a className="flex items-center gap-2" href="#home">{t.back}<ArrowUp size={16} /></a>
      </div>
    </div>
  </footer>
}
