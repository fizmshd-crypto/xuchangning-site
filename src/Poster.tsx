import { memo, useId } from 'react'
import { experiences } from './data/experiences'
import { methods } from './data/methods'
import type { Lang } from './data/site'

const range = (count: number) => Array.from({length: count}, (_, i) => i)

function Artwork({ index }: { index: number }) {
  const id = useId()
  if (index === 0) return <svg viewBox="0 0 300 408">
    <path fill="#202023" d="M19 363v-40h33v-26h17V19h18v240h46v-29h34v17h17v116h-17v-86h-26v86h-8v-66H87v-38H69v38H52v26h-33ZM204 363V19h27v139h25v-28h17v74h-42v43h-16v116Z" />
    <path fill="#0047ff" d="M69 363V77L87 59v304ZM96 363V259h37v104ZM167 247v-63h37v120h-20v-57ZM215 19h25v285h8v59h-8v-59h-9V92h-16ZM256 204v-46h16v-53h9v99Z"/>
    <path stroke="#141416" strokeWidth=".72" d="M52 19v304M96 19v344M151 19v344M231 19v344M249 19v344M19 92h262M19 204h262M19 277h262M151 304h130" />
    <path fill="#f6f7f9" d="M15 93h189v91H15z"/>
  </svg>
  if (index === 1) return <svg viewBox="0 0 300 408">
    <defs><g id={id}>
      {range(38).map(i => <circle key={i} cx={150 + 122 * Math.pow(i / 37, 1.65)} cy="246"
        transform={`rotate(${-i * 5} 150 246)`} r={.16 + i * .023} />)}
    </g></defs>
    {range(160).map(i => <use key={i} href={'#' + id} transform={`rotate(${i * 2.25} 150 246)`}
      fill="white" opacity={.66 + .33 * Math.cos(i * Math.PI / 20)} />)}
  </svg>
  if (index === 2) return <svg viewBox="0 0 300 408" stroke="#ffc4ac" fill="none" strokeWidth=".6" opacity=".55">
    {range(7).map(i => <path key={i} opacity=".45" d={`M${14+i*68} 0v380 M0 ${14+i*65}h300`}/>)}
    {range(5).map(i => <circle key={i} cx="150" cy="205" r={97 + i * 15}/>)}
    {range(24).map(i => <path key={i} transform={`rotate(${i*15} 150 205)`} d="M150 108V21" />)}
  </svg>
  return <svg viewBox="0 0 300 408">
    <defs>
      <linearGradient id={id}>
        <stop stopColor="#0047ff"/><stop offset=".56" stopColor="#0047ff" stopOpacity=".6"/><stop offset="1" stopColor="#0047ff" stopOpacity="0"/>
      </linearGradient>
      <linearGradient id={id+'s'}>
        <stop stopColor="white" stopOpacity="0"/><stop offset=".38" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity=".05"/>
      </linearGradient>
      <g id={id+'r'}>
        <path fill={`url(#${id})`} d="M0 38v33l310 106ZM0 181l78-53L300 0h-75Z"/>
        <path fill={`url(#${id})`} transform="translate(300) scale(-1 1)" d="M0 178L166 0h67Z"/>
        <path fill={`url(#${id}s)`} d="M38 154L220 0h35ZM67 148L300 15v23Z"/>
      </g>
    </defs>
    <use href={'#'+id+'r'}/><use href={'#'+id+'r'} transform="rotate(180 150 204)"/>
  </svg>
}

export const Poster = memo(function Poster({ index, lang }: { index: number; lang: Lang }) {
  const job = experiences[index]
  return <span className={'print p' + index}>
    <Artwork index={index} />
    <span className="headline"><strong>{job.poster[lang]}</strong>{job.poster.metric}</span>
    <span className="imprint">{job.date.replaceAll(' ', '')}<span>{job[lang].title.split(' · ')[0].replace('婚恋', '')}</span></span>
  </span>
})

export function Method({ index, lang }: { index: number; lang: Lang }) {
  const m = methods[index]
  return <div className={'mount method m' + index} aria-hidden="true">
    <div style={{backgroundColor: m.color}}>
      <svg viewBox="0 0 200 200" fill="none" stroke="currentColor">
        {range(13).map(i => index % 3 === 0 ?
          <circle key={i} cx={75+i*3} cy="100" r={30+i*3}/> :
          <rect key={i} x={25+i*4} y={25+i*4} width={150-i*8} height={150-i*8}
            transform={`rotate(${i*(index+1)} 100 100)`} />)}
      </svg>
      <b>{m[lang]}</b><small>{m.caption}</small>
    </div>
  </div>
}
