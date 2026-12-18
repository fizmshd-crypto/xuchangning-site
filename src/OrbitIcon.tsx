const icons = {
  workflow: <>
    <defs>
      <radialGradient id="pearl" cx=".32" cy=".21" r=".8">
        <stop stopColor="#f1fcff" /><stop offset=".3" stopColor="#9bd6ff" />
        <stop offset=".77" stopColor="#4686dc" /><stop offset="1" stopColor="#275ba5" />
      </radialGradient>
    </defs>
    <path d="M12 47 29 29 23 10M29 29 51 17M29 29 48 50" fill="none" stroke="#4578b4" strokeWidth="6" />
    <path d="M11 45 28 27 22 8M28 27 50 15M28 27 47 48" fill="none" stroke="#bfe9ff" strokeWidth="2" />
    <g fill="url(#pearl)">
      <circle cx="23" cy="10" r="8" /><circle cx="51" cy="17" r="10" />
      <circle cx="12" cy="47" r="10" /><circle cx="48" cy="50" r="9" />
      <circle cx="29" cy="29" r="12" />
    </g>
  </>,
  layers: <>
    <defs>
      <linearGradient id="jade" x2=".45" y2="1">
        <stop stopColor="#edffdb" /><stop offset="1" stopColor="#6bc69b" />
      </linearGradient>
      <linearGradient id="jade-edge">
        <stop stopColor="#66ba92" /><stop offset=".52" stopColor="#49a580" />
        <stop offset=".54" stopColor="#23705c" /><stop offset="1" stopColor="#388968" />
      </linearGradient>
    </defs>
    {[28, 15, 2].map(y => <g key={y} transform={`translate(0 ${y})`}>
      <path fill="url(#jade-edge)" d="M4 14h56v6q0 2-4 4L36 34q-4 2-8 0L8 24q-4-2-4-4Z" />
      <path fill="url(#jade)" stroke="#ccffdf" d="M28 1q4-2 8 0l21 10q6 3 0 6L36 28q-4 2-8 0L7 17q-6-3 0-6Z" />
    </g>)}
  </>,
  pen: <g transform="rotate(36 32 32)">
    <defs>
      <linearGradient id="copper">
        <stop stopColor="#9f4f22" /><stop offset=".28" stopColor="#f7ba75" />
        <stop offset=".46" stopColor="#ffedbf" /><stop offset=".52" stopColor="#d9904e" />
        <stop offset=".85" stopColor="#b96737" /><stop offset="1" stopColor="#ffcf88" />
      </linearGradient>
    </defs>
    <path fill="#884122" d="M20 14h25l8 19-20 31L12 33Z" />
    <path fill="url(#copper)" stroke="#ffe4b0" d="M19 12h26l6 19-19 31-19-31Z" />
    <path d="M32 33v28" stroke="#763919" strokeWidth="2" />
    <circle cx="32" cy="31" r="4" fill="#603825" stroke="#fcda9f" />
    <rect x="18" y="1" width="28" height="13" rx="4" fill="#52372c" />
    <rect x="15" y="9" width="34" height="7" rx="3" fill="url(#copper)" />
  </g>,
  film: <g transform="rotate(-6 32 32)">
    <defs>
      <linearGradient id="slate" x2=".7" y2="1">
        <stop stopColor="#828694" /><stop offset="1" stopColor="#292b37" />
      </linearGradient>
      <linearGradient id="rose" x2=".4" y2="1">
        <stop stopColor="#ffe2e5" /><stop offset="1" stopColor="#b76a81" />
      </linearGradient>
    </defs>
    <rect x="6" y="24" width="52" height="36" rx="7" fill="#814858" />
    <rect x="5" y="22" width="52" height="35" rx="6" fill="url(#rose)" />
    <path d="M27 35q0-2 2-1l11 6q2 1 0 2l-11 6q-2 1-2-1Z" fill="#fff9f3" />
    {[0, -16].map(a => <g key={a} transform={a ? 'rotate(-16 6 22) translate(0 -11)' : undefined}>
      <rect x="5" y="20" width="53" height="11" rx="3" fill="url(#slate)" stroke="#ffffff80" />
      <path d="M11 20h8l7 11h-8zm17 0h8l7 11h-8zm17 0h7l6 9v2h-6z" fill="#fff9ef" />
    </g>)}
  </g>,
  growth: <>
    <defs>
      <linearGradient id="violet">
        <stop stopColor="#d6c7ff" /><stop offset="1" stopColor="#8973d7" />
      </linearGradient>
    </defs>
    {[35, 21, 5].map((y, i) => <g key={y} transform={`translate(${4 + 19 * i} ${y})`}>
      <rect width="16" height={57 - y} rx="4" fill="#6550ae" />
      <rect width="12" height={57 - y} rx="3" fill="url(#violet)" />
      <rect width="16" height="6" rx="3" fill="#e1d7ff" />
    </g>)}
  </>,
  trend: <>
    <defs>
      <linearGradient id="teal" x2=".8" y2=".5">
        <stop stopColor="#c5fcec" /><stop offset="1" stopColor="#32ab98" />
      </linearGradient>
    </defs>
    <g fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="9">
      <path d="M7 48 23 31 34 39 55 13M38 13h17v17" stroke="#197969" />
      <path d="M7 44 23 27 34 35 55 9M38 9h17v17" stroke="url(#teal)" />
      <path d="M6 41 22 24 33 32 55 6H38" stroke="#d5fff5" strokeWidth="1.5" />
    </g>
  </>,
  star: <>
    <defs>
      <linearGradient id="amber" x2=".6" y2="1">
        <stop stopColor="#fff6ce" /><stop offset=".6" stopColor="#f9c364" /><stop offset="1" stopColor="#c6771f" />
      </linearGradient>
    </defs>
    <path fill="url(#amber)" d="M28 3Q32 30 55 33 32 37 28 62 23 37 1 33 24 29 28 3M52 0Q54 11 64 12 54 14 52 24 50 14 40 12 50 10 52 0" />
    <path fill="#fff1b6" d="M28 3V33H1Q24 29 28 3M28 62V33H55Q32 37 28 62" />
    <path fill="#df9431" d="M1 33H28V62Q23 37 1 33" />
  </>,
}

export function OrbitIcon({ name }: { name: keyof typeof icons }) {
  return <svg aria-hidden="true" viewBox="0 0 64 64">{icons[name]}</svg>
}
