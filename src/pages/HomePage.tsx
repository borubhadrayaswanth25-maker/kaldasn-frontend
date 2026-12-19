import { Link } from 'react-router-dom'
import type React from 'react'

const VALUES = [
  { title: 'Audacious creativity', desc: 'We question old assumptions and bring genuinely new ideas to every piece.' },
  { title: 'Strong grit',          desc: 'Tough briefs get worked through, not worked around, until the result is right.' },
  { title: 'Premium quality',      desc: 'High standards on every print, with no corners cut on finish or material.' },
  { title: 'Sheer precision',      desc: 'Measured twice, printed once. Every detail is deliberate and checked.' },
]

/* ── Path card SVG illustrations ─────────────────────────────────────────
   Ported directly from kaldasn-site/js/app.js  pathArt()
   Three radial-background panels: collection | design | upload
   ──────────────────────────────────────────────────────────────────────── */
function PathArtCollection() {
  return (
    <svg viewBox="0 0 250 200" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="pa-col" cx="50%" cy="46%" r="70%">
          <stop offset="0"   stopColor="#1E4448"/>
          <stop offset=".5"  stopColor="#16262B"/>
          <stop offset="1"   stopColor="#121019"/>
        </radialGradient>
        <linearGradient id="pg-col" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0"   stopColor="#FBF2CE"/>
          <stop offset=".4"  stopColor="#C39B2A"/>
          <stop offset="1"   stopColor="#9C7518"/>
        </linearGradient>
      </defs>
      <rect width="250" height="200" fill="url(#pa-col)"/>
      <ellipse cx="125" cy="160" rx="92" ry="9" fill="#000" opacity=".35"/>
      {/* figure */}
      <path d="M52 156 C52 126 60 114 72 114 C84 114 92 126 92 156Z" fill="url(#pg-col)"/>
      <circle cx="72" cy="96" r="22" fill="url(#pg-col)"/>
      {/* vase */}
      <path d="M118 30 L132 30 C130 42 126 48 128 58 C132 78 146 94 144 120 C142 142 134 156 125 156 C116 156 108 142 106 120 C104 94 118 78 122 58 C124 48 120 42 118 30Z" fill="#1D5A61"/>
      {/* orb */}
      <circle cx="186" cy="118" r="30" fill="url(#pg-col)"/>
      <ellipse cx="186" cy="118" rx="48" ry="12" fill="none" stroke="#E9D28A" strokeWidth="3" transform="rotate(-18 186 118)"/>
    </svg>
  )
}

function PathArtDesign() {
  return (
    <svg viewBox="0 0 250 200" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="pa-des" cx="50%" cy="46%" r="70%">
          <stop offset="0"  stopColor="#1E4448"/>
          <stop offset=".5" stopColor="#16262B"/>
          <stop offset="1"  stopColor="#121019"/>
        </radialGradient>
      </defs>
      <rect width="250" height="200" fill="url(#pa-des)"/>
      <g fill="none" stroke="#E4C36A" strokeWidth="1" opacity=".85">
        <circle cx="125" cy="100" r="62"/>
        <ellipse cx="125" cy="100" rx="62" ry="20"/>
        <ellipse cx="125" cy="100" rx="62" ry="42" opacity=".6"/>
        <ellipse cx="125" cy="100" rx="22" ry="62"/>
        <ellipse cx="125" cy="100" rx="44" ry="62" opacity=".6"/>
      </g>
      <circle cx="125" cy="38"  r="4" fill="#E4C36A"/>
      <circle cx="187" cy="100" r="4" fill="#E4C36A"/>
      <circle cx="125" cy="162" r="4" fill="#E4C36A"/>
      <circle cx="63"  cy="100" r="4" fill="#E4C36A"/>
    </svg>
  )
}

function PathArtUpload() {
  return (
    <svg viewBox="0 0 250 200" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="pa-upl" cx="50%" cy="46%" r="70%">
          <stop offset="0"  stopColor="#1E4448"/>
          <stop offset=".5" stopColor="#16262B"/>
          <stop offset="1"  stopColor="#121019"/>
        </radialGradient>
        <linearGradient id="pg-upl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0"  stopColor="#FBF2CE"/>
          <stop offset=".4" stopColor="#C39B2A"/>
          <stop offset="1"  stopColor="#9C7518"/>
        </linearGradient>
      </defs>
      <rect width="250" height="200" fill="url(#pa-upl)"/>
      {/* photo */}
      <rect x="34"  y="52"  width="76" height="96" rx="6" fill="#EAE4D7"  transform="rotate(-6 72 100)"/>
      <rect x="42"  y="60"  width="60" height="62" fill="#2A5A60"         transform="rotate(-6 72 100)"/>
      <circle cx="64" cy="82" r="8"   fill="#E4C36A"                      transform="rotate(-6 72 100)"/>
      {/* arrow */}
      <path d="M122 100 L144 100" stroke="#E4C36A" strokeWidth="2" strokeDasharray="3 4"/>
      <path d="M142 94 L150 100 L142 106" fill="none" stroke="#E4C36A" strokeWidth="2"/>
      {/* hexagon 3-D block */}
      <path d="M190 58 L222 76 L222 118 L190 136 L158 118 L158 76 Z" fill="url(#pg-upl)"/>
      <path d="M190 58 L222 76 L190 94 L158 76 Z"       fill="#FBF2CE" opacity=".55"/>
      <path d="M190 94 L190 136 L158 118 L158 76 Z"     fill="#000"    opacity=".22"/>
    </svg>
  )
}

const PATHS = [
  {
    label:     'Shop the collection',
    desc:      'Finished pieces from our studio: collectibles, characters, tabletop sets and decor, ready to order.',
    linkLabel: 'Browse pieces',
    to:        '/collection',
    Art:       PathArtCollection,
    disabled:  false,
  },
  {
    label:     'Design your own',
    desc:      'Build your piece in our 3D studio from simple shapes, then download the STL file or order the print from us.',
    linkLabel: 'Coming soon',
    to:        null,
    Art:       PathArtDesign,
    disabled:  true,
  },
  {
    label:     'Prototype from a photo',
    desc:      "For businesses: share photos of a product or sketch and we'll return a printable prototype design.",
    linkLabel: 'Request a prototype',
    to:        '/prototype',
    Art:       PathArtUpload,
    disabled:  false,
  },
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section style={{ position: 'relative', overflow: 'hidden', background: 'var(--ink)', color: 'var(--on-ink)' }}>
        {/* radial glow */}
        <div style={{
          position: 'absolute', right: '-8%', top: '50%',
          width: 900, height: 900, transform: 'translateY(-50%)',
          background: 'radial-gradient(circle, rgba(30,78,84,.75) 0%, rgba(20,44,48,.45) 30%, rgba(18,16,25,0) 65%)',
          pointerEvents: 'none',
        }}/>

        <div style={{
          position: 'relative', maxWidth: 1240, margin: '0 auto',
          display: 'grid', gridTemplateColumns: '1.1fr .9fr',
          alignItems: 'center', gap: 48,
          padding: 'clamp(64px,9vw,120px) clamp(18px,4vw,48px)',
        }}>
          {/* copy */}
          <div>
            <h1 style={{ fontSize: 'clamp(52px,7.4vw,104px)', fontWeight: 500, lineHeight: .98, letterSpacing: '-.015em', color: 'var(--on-ink)' }}>
              Dream it.<br/>Design it.<br/>Make it real.
            </h1>
            <p style={{ color: 'var(--on-ink-dim)', fontSize: 17, maxWidth: '48ch', marginTop: 30, lineHeight: 1.7 }}>
              Collectibles, figures and custom pieces, 3D printed with care in premium plastics.
              Choose from our collection, describe your own idea, or send us a photo to turn into a prototype.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 40 }}>
              <Link to="/collection" className="btn-gold">Shop the collection</Link>
              <Link to="/prototype"  className="btn-ghost-light">Design your own</Link>
            </div>
          </div>

          {/* seal image — trishul / mahakaal seal */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <img
              src="/kaldasn-seal.png"
              alt="KALDASN Mahakaal seal"
              style={{
                width: 'min(440px, 100%)',
                filter: 'drop-shadow(0 30px 70px rgba(0,0,0,.6))',
                animation: 'sealIn 1.4s cubic-bezier(.2,.7,.2,1) both',
              }}
            />
          </div>
        </div>

        <style>{`
          @keyframes sealIn {
            from { opacity: 0; transform: scale(.94); }
            to   { opacity: 1; transform: none; }
          }
        `}</style>
      </section>

      {/* ── THREE PATHS ───────────────────────────────────────────────── */}
      <section style={{ maxWidth: 1240, margin: '0 auto', padding: '96px clamp(18px,4vw,48px) 100px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 44 }}>
          <h2 style={{ fontSize: 'clamp(34px,4vw,48px)' }}>Three ways to make something</h2>
          <p style={{ color: 'var(--text-dim)', maxWidth: '34ch' }}>Pick the one that matches what you already have in mind.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
          {PATHS.map(({ label, desc, linkLabel, to, Art, disabled }) => {
            const inner = (
              <>
                <div style={{ aspectRatio: '5/4', background: 'var(--ink)' }}>
                  <Art />
                </div>
                <div style={{ padding: '26px 26px 30px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3 style={{ fontSize: 28 }}>{label}</h3>
                  <p style={{ color: 'var(--text-dim)', marginTop: 10, flex: 1 }}>{desc}</p>
                  <span style={{
                    marginTop: 22, fontWeight: 700, fontSize: 14,
                    color: disabled ? 'var(--text-dim)' : 'var(--gold-deep)',
                    borderBottom: disabled ? 'none' : '1px solid currentColor',
                    alignSelf: 'flex-start', paddingBottom: 2,
                  }}>
                    {linkLabel}
                  </span>
                </div>
              </>
            )

            const cardStyle: React.CSSProperties = {
              display: 'flex', flexDirection: 'column',
              background: 'var(--ash-2)',
              border: '1px solid var(--ash-line)',
              borderRadius: 'var(--r-lg)', overflow: 'hidden',
              textDecoration: 'none',
              opacity: disabled ? 0.55 : 1,
              cursor: disabled ? 'default' : 'pointer',
              transition: 'border-color .25s, transform .25s',
            }

            if (disabled) {
              return (
                <div key={label} style={cardStyle}>
                  {inner}
                </div>
              )
            }

            return (
              <Link
                key={label}
                to={to!}
                style={cardStyle}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.borderColor = 'var(--gold)'
                  el.style.transform   = 'translateY(-3px)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.borderColor = 'var(--ash-line)'
                  el.style.transform   = 'none'
                }}
              >
                {inner}
              </Link>
            )
          })}
        </div>
      </section>

      {/* ── VALUES ────────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--ink)', color: 'var(--on-ink)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '96px clamp(18px,4vw,48px)' }}>
          <h2 style={{ fontSize: 'clamp(34px,4vw,48px)', maxWidth: '18ch' }}>What we hold ourselves to</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', marginTop: 56, borderTop: '1px solid var(--ink-line)' }}>
            {VALUES.map((v, i) => (
              <div key={v.title} style={{
                padding: '32px 28px 8px 0',
                paddingLeft:  i > 0 ? 28 : 0,
                borderLeft:   i > 0 ? '1px solid var(--ink-line)' : 'none',
              }}>
                <h3 style={{ fontSize: 25, color: 'var(--gold-hi)' }}>{v.title}</h3>
                <p style={{ color: 'var(--on-ink-dim)', marginTop: 12, fontSize: 14.5 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROTOTYPE CTA ─────────────────────────────────────────────── */}
      <section style={{ background: 'var(--ash-2)', borderTop: '1px solid var(--ash-line)', padding: '96px clamp(18px,4vw,48px)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(34px,4vw,48px)' }}>Prototype from a photo</h2>
          <p style={{ color: 'var(--text-dim)', marginTop: 16, marginBottom: 36, fontSize: 16, lineHeight: 1.7 }}>
            For businesses and makers. Share photos of your product, part or sketch and our team
            returns a printable prototype design, usually within two working days.
          </p>
          <Link to="/prototype" className="btn-gold">Submit a request</Link>
        </div>
      </section>
    </>
  )
}
