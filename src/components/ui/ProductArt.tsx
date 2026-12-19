/**
 * SVG product art — ported directly from kaldasn-site/js/app.js
 * Each shape matches the original exactly.
 */

let artSeq = 0

function shade(hex: string, amt: number): string {
  let c = hex.replace('#', '')
  if (c.length === 3) c = c.split('').map(x => x + x).join('')
  const n = parseInt(c, 16)
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(amt > 0 ? v + (255 - v) * amt : v * (1 + amt))))
  return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('')
}

export type ShapeType =
  | 'blade' | 'figure' | 'book' | 'trident' | 'lamp'
  | 'vase' | 'bust' | 'tower' | 'orb' | 'gear'
  | 'temple' | 'standobj'

// Map product names → shape + color (matching original catalog)
export const PRODUCT_ART: Record<string, { shape: ShapeType; color: string; badge?: string }> = {
  'Katana, signature edition':   { shape: 'blade',    color: '#C9A227', badge: 'Signature' },
  'Chibi companion':             { shape: 'figure',   color: '#E7B8A0', badge: 'Customisable' },
  'Folding chess book':          { shape: 'book',     color: '#5E3324', badge: 'Bestseller' },
  'Trishul desk stand':          { shape: 'trident',  color: '#C9A227' },
  'Crescent moon lamp':          { shape: 'lamp',     color: '#EAE4D7' },
  'Ribbed spiral vase':          { shape: 'vase',     color: '#0E4A50' },
  'Guardian bust':               { shape: 'bust',     color: '#8C8577' },
  'Adventurer dice tower':       { shape: 'tower',    color: '#252130' },
  'Orbit sculpture':             { shape: 'orb',      color: '#C9A227' },
  'Gear cable organiser':        { shape: 'gear',     color: '#1C1A22' },
  'Temple architecture model':   { shape: 'temple',   color: '#D9CBB0', badge: 'Made to order' },
  'Phone and card stand':        { shape: 'standobj', color: '#5E3324' },
}

interface ArtProps {
  shape: ShapeType
  color: string
  view?: 0 | 1 | 2
}

export function ProductArt({ shape, color, view = 0 }: ArtProps) {
  const id = `a${++artSeq}`
  const hi   = shade(color, 0.55)
  const mid  = color
  const lo   = shade(color, -0.55)
  const deep = shade(color, -0.75)
  const F = `url(#${id}m)`
  const S = `url(#${id}s)`

  const views = [
    '',
    'translate(100 110) scale(.86 1) translate(-100 -110) skewY(-3)',
    'translate(100 100) scale(1.45) translate(-100 -96)',
  ]

  const shapeMap: Record<ShapeType, React.ReactNode> = {
    figure: <>
      <ellipse cx="100" cy="150" rx="30" ry="7" fill={deep}/>
      <path d="M78 150 C78 118 86 104 100 104 C114 104 122 118 122 150 Z" fill={F}/>
      <circle cx="100" cy="80" r="30" fill={F}/>
      <path d="M70 78 C70 54 84 46 100 46 C118 46 131 56 131 80 C122 66 110 62 100 62 C88 62 78 68 70 78 Z" fill={S}/>
      <circle cx="90" cy="84" r="3.4" fill={deep}/>
      <circle cx="110" cy="84" r="3.4" fill={deep}/>
    </>,
    blade: <>
      <g transform="rotate(-38 100 104)">
        <rect x="96" y="22" width="8" height="112" rx="3" fill={F}/>
        <path d="M96 22 L104 22 L100 10 Z" fill={hi}/>
        <rect x="99" y="24" width="1.4" height="108" fill={hi} opacity=".8"/>
        <ellipse cx="100" cy="136" rx="16" ry="4.5" fill={S}/>
        <rect x="95.5" y="138" width="9" height="42" rx="3" fill={deep}/>
        <path d="M95.5 144 l9 6 M95.5 152 l9 6 M95.5 160 l9 6 M95.5 168 l9 6" stroke={mid} strokeWidth="1.5"/>
      </g>
      <ellipse cx="100" cy="176" rx="46" ry="6" fill="#000" opacity=".35"/>
    </>,
    book: <>
      <path d="M40 128 L100 100 L160 128 L100 156 Z" fill={F}/>
      <path d="M40 128 L40 138 L100 166 L100 156 Z" fill={lo}/>
      <path d="M160 128 L160 138 L100 166 L100 156 Z" fill={deep}/>
      {Array.from({ length: 16 }, (_, i) => {
        const r = Math.floor(i / 4), c = i % 4
        if ((r + c) % 2) return null
        const x = 100 + (c - r) * 15, y = 107 + (c + r) * 7
        return <path key={i} d={`M${x} ${y} l15 7 l-15 7 l-15 -7 Z`} fill={hi} opacity=".45"/>
      })}
      <rect x="92" y="84" width="4" height="14" rx="2" fill="#EAE4D7"/>
      <circle cx="94" cy="82" r="4" fill="#EAE4D7"/>
      <rect x="112" y="92" width="4" height="12" rx="2" fill="#1C1A22"/>
      <circle cx="114" cy="90" r="3.6" fill="#1C1A22"/>
    </>,
    trident: <>
      <ellipse cx="100" cy="164" rx="36" ry="6" fill="#000" opacity=".35"/>
      <path d="M76 150 Q100 176 124 150 Q100 162 76 150 Z" fill={F}/>
      <rect x="97" y="72" width="6" height="84" fill={F}/>
      <rect x="74" y="68" width="52" height="7" rx="3.5" fill={F}/>
      <path d="M100 26 L106 48 L100 66 L94 48 Z" fill={S}/>
      <path d="M82 68 C74 58 72 44 80 32 C82 46 86 58 90 68 Z" fill={F}/>
      <path d="M118 68 C126 58 128 44 120 32 C118 46 114 58 110 68 Z" fill={F}/>
      <circle cx="68" cy="71" r="3.5" fill={mid}/>
      <circle cx="132" cy="71" r="3.5" fill={mid}/>
    </>,
    lamp: <>
      <ellipse cx="100" cy="160" rx="38" ry="7" fill="#000" opacity=".35"/>
      <rect x="72" y="146" width="56" height="12" rx="4" fill="#3A3444"/>
      <circle cx="100" cy="92" r="52" fill="#FFD98A" opacity=".16"/>
      <path d="M100 40 A52 52 0 1 0 146 118 A42 42 0 1 1 100 40 Z" fill={F}/>
      <path d="M100 40 A52 52 0 1 0 146 118 A42 42 0 1 1 100 40 Z" fill="#FFE7A8" opacity=".35"/>
    </>,
    vase: <>
      <ellipse cx="100" cy="170" rx="30" ry="6" fill="#000" opacity=".35"/>
      <path d="M84 30 L116 30 C114 44 108 50 110 62 C114 84 132 102 130 130 C128 152 118 168 100 168 C82 168 72 152 70 130 C68 102 86 84 90 62 C92 50 86 44 84 30 Z" fill={F}/>
      {[48,62,76,90,104,118,132,146,158].map((y, i) =>
        <path key={y} d={`M${74 + Math.abs(i - 5) * 1.6} ${y} Q100 ${y + 6} ${126 - Math.abs(i - 5) * 1.6} ${y}`} stroke={hi} strokeWidth="1" fill="none" opacity=".35"/>
      )}
      <ellipse cx="100" cy="30" rx="16" ry="3.5" fill={deep}/>
    </>,
    bust: <>
      <ellipse cx="100" cy="168" rx="44" ry="7" fill="#000" opacity=".35"/>
      <rect x="70" y="148" width="60" height="16" rx="3" fill={lo}/>
      <path d="M58 150 C60 122 76 112 100 112 C124 112 140 122 142 150 Z" fill={F}/>
      <rect x="90" y="96" width="20" height="22" fill={lo}/>
      <ellipse cx="100" cy="74" rx="26" ry="32" fill={F}/>
      <path d="M74 66 C74 40 126 40 126 66 C120 54 112 50 100 50 C88 50 80 54 74 66 Z" fill={S}/>
      <path d="M92 80 Q100 86 108 80" stroke={deep} strokeWidth="2" fill="none"/>
    </>,
    tower: <>
      <ellipse cx="100" cy="168" rx="46" ry="7" fill="#000" opacity=".35"/>
      <rect x="66" y="70" width="68" height="94" fill={F}/>
      <rect x="66" y="70" width="68" height="94" fill={`url(#${id}v)`}/>
      {[66,80,94,108,122].map(x =>
        <rect key={x} x={x} y="58" width="10" height="14" fill={F}/>
      )}
      <path d="M88 164 L88 136 Q100 122 112 136 L112 164 Z" fill={deep}/>
      <rect x="94" y="88" width="12" height="18" rx="6" fill="#FFD98A" opacity=".7"/>
    </>,
    orb: <>
      <ellipse cx="100" cy="166" rx="34" ry="6" fill="#000" opacity=".35"/>
      <path d="M82 160 L118 160 L110 146 L90 146 Z" fill={lo}/>
      <circle cx="100" cy="98" r="40" fill={F}/>
      <ellipse cx="100" cy="98" rx="66" ry="18" fill="none" stroke={S} strokeWidth="5" transform="rotate(-18 100 98)"/>
    </>,
    gear: <>
      <ellipse cx="100" cy="164" rx="44" ry="7" fill="#000" opacity=".35"/>
      <g transform="translate(100 100)">
        {Array.from({ length: 12 }, (_, i) =>
          <rect key={i} x="-7" y="-60" width="14" height="18" rx="2" fill={F} transform={`rotate(${i * 30})`}/>
        )}
        <circle r="46" fill={F}/>
        <circle r="18" fill={deep}/>
        <circle r="46" fill="none" stroke={hi} strokeWidth="1" opacity=".4"/>
      </g>
    </>,
    temple: <>
      <ellipse cx="100" cy="170" rx="56" ry="7" fill="#000" opacity=".35"/>
      <rect x="46" y="150" width="108" height="16" fill={lo}/>
      <rect x="58" y="120" width="84" height="30" fill={F}/>
      <path d="M64 120 L136 120 L126 92 L74 92 Z" fill={F}/>
      <path d="M76 92 L124 92 L116 66 L84 66 Z" fill={S}/>
      <path d="M86 66 L114 66 L106 44 L94 44 Z" fill={F}/>
      <path d="M96 44 L104 44 L100 28 Z" fill={hi}/>
      <rect x="92" y="130" width="16" height="20" fill={deep}/>
      {[66,80,120,134].map(x =>
        <rect key={x} x={x} y="126" width="4" height="24" fill={lo}/>
      )}
    </>,
    standobj: <>
      <ellipse cx="100" cy="166" rx="48" ry="7" fill="#000" opacity=".35"/>
      <path d="M58 160 L142 160 L142 146 L58 146 Z" fill={lo}/>
      <path d="M70 146 L100 60 L114 60 L90 146 Z" fill={F}/>
      <rect x="104" y="92" width="36" height="54" rx="4" fill={F}/>
      <rect x="110" y="98" width="24" height="3" fill={deep}/>
      <rect x="92" y="54" width="44" height="80" rx="6" fill="#1C1A22" transform="rotate(20 114 94)"/>
      <rect x="96" y="60" width="36" height="66" rx="3" fill="#20394A" transform="rotate(20 114 94)"/>
    </>,
  }

  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id={`${id}b`} cx="50%" cy="44%" r="70%">
          <stop offset="0" stopColor="#1E4448"/>
          <stop offset=".45" stopColor="#16262B"/>
          <stop offset="1" stopColor="#121019"/>
        </radialGradient>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={hi}/>
          <stop offset=".45" stopColor={mid}/>
          <stop offset="1" stopColor={lo}/>
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={lo}/>
          <stop offset=".5" stopColor={hi}/>
          <stop offset="1" stopColor={lo}/>
        </linearGradient>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".12"/>
          <stop offset=".5" stopColor="#fff" stopOpacity="0"/>
          <stop offset="1" stopColor="#000" stopOpacity=".3"/>
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${id}b)`}/>
      <g transform={views[view] || ''}>
        {shapeMap[shape]}
      </g>
    </svg>
  )
}
