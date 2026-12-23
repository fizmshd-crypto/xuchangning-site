import { useEffect, useState } from 'react'
import { ArrowUpRight, Copy } from 'lucide-react'
import { avatar, copy, copyright, email, motto, platforms, qr, wechat, type Lang } from './data/site'
import { Modal } from './Gallery'
import './contact.css'

function Seal() {
  return <svg className="seal" viewBox="0 0 100 100" role="img" aria-label={motto}>
    <defs><path id="ring" d="M14 50a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" /></defs>
    <text fontSize="15.5" fill="currentColor">
      <textPath href="#ring" textLength="222">{motto} · </textPath>
    </text>
    <path d="M50 34 Q52 48 66 50 Q52 52 50 66 Q48 52 34 50 Q48 48 34 50" />
  </svg>
}

function CopyButton({ lang, value }: { lang: Lang; value: string }) {
  const [state, setState] = useState<'copied' | 'failed'>()
  const t = copy[lang]
  useEffect(() => {
    if (!state) return
    const timer = setTimeout(() => setState(undefined), 2200)
    return () => clearTimeout(timer)
  }, [state])
  async function save() {
    try {
      await navigator.clipboard.writeText(value)
      setState('copied')
    } catch { setState('failed') }
  }
  const label = value === email ? t.copyEmail : t.copy
  return <button className="pill" onClick={save} aria-live="polite"><Copy />
    {state === 'failed' && value === email ? t.emailFailed : state ? t[state] : label}
  </button>
}

export function About({ lang }: { lang: Lang }) {
  const [showQR, setShowQR] = useState(false)
  const [detail, setDetail] = useState<number>()
  const t = copy[lang]
  const growth = lang === 'zh' ? '增长' : 'growth'
  const [start, end] = t.subtitle.split(growth)
  return <section id="about">
    <div className="wrap">
      <div className="section-head">
        <div><div className="eyebrow">04 // ABOUT &amp; CONTACT</div><h2>{lang === 'zh' ? '关于我' : 'About'}</h2></div>
        <Seal />
      </div>
      <div className="bio">
        <div className="identity">
          <div className="avatar">
            <img src={avatar} alt="" loading="lazy" decoding="async" />
            <img src={avatar} alt={t.name} loading="lazy" decoding="async" />
          </div>
          <div className="location"><strong>{lang === 'zh' ? '许长宁 · XU CHANGNING' : t.name}</strong><span>{t.open}</span></div>
          <dl>
            <div><dt>{t.role}</dt><dd>{t.field}</dd></div>
            <div><dt>{t.belief}</dt><dd>{t.principle}</dd></div>
          </dl>
        </div>
        <div>
          <blockquote>{start}<span>{growth}</span>{end}</blockquote>
          <div className="bento">
            {t.bento.map(([title, text], i) => <button key={i} onClick={() => setDetail(i)}>
              <span className="eyebrow">0{i+1}<ArrowUpRight size={16}/></span>
              <strong>{title}</strong>{text}
            </button>)}
          </div>
        </div>
      </div>
      <div id="contact">
        <div className="cooperation">
          <h3>COOPERATION // {t.offers}</h3>
          <ul>{t.opportunities.map(offer => <li key={offer}>{offer}</li>)}</ul>
          <div className="email">
            <a href={'mailto:' + email} title={t.emailNote}>{email}</a>
            <CopyButton lang={lang} value={email} />
            <button className="pill" onClick={() => setShowQR(true)}>{t.message}</button>
          </div>
        </div>
        <div className="socials">
          <h3>SOCIAL // {t.socials}</h3>
          {platforms.map(p => <a key={p.href} className="social" href={p.href} target="_blank" rel="noopener noreferrer">
            {p[lang]}<ArrowUpRight size={15} /><span className={'tag ' + p.status}>{t[p.status]}</span>
          </a>)}
        </div>
      </div>
    </div>
    <footer><span>{copyright} {t.name} · xuchangning.com</span><a href="#home">{t.top} ↑</a></footer>
    {showQR && <Modal lang={lang} label={t.wechat} close={() => setShowQR(false)}>
      <div className="reading qr">
        <img src={qr.src} alt={qr[lang]} loading="lazy" decoding="async" />
        <p className="select-all">{wechat}</p><CopyButton lang={lang} value={wechat} />
      </div>
    </Modal>}
    {detail !== undefined && <Modal lang={lang} close={() => setDetail(undefined)} label={t.bento[detail][0]}>
      <div className="reading">
        <h3>{t.bento[detail][0]}</h3>
        {detail === 2 ? t.story.map(p => <p key={p}>{p}</p>) :
          t.strengths.map(([title, text], i) => (i === 1) === (detail === 1) &&
            <p key={title}><strong className="block">{title}</strong>{text}</p>)}
      </div>
    </Modal>}
  </section>
}
