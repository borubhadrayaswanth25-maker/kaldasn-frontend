import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--ink)',
      color: 'var(--on-ink-dim)',
      padding: '64px clamp(18px,4vw,48px) 28px',
      borderTop: '1px solid var(--ink-line)',
    }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', display: 'flex', justifyContent: 'space-between', gap: 40, flexWrap: 'wrap' }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img src="/kaldasn-seal.png" alt="" style={{ width: 56, height: 56 }} />
          <span className="wordmark" style={{ fontSize: 20 }}>KALDASN</span>
        </div>

          <div style={{ display: 'flex', gap: 72 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontFamily: 'Manrope', fontSize: 13, color: 'var(--on-ink)', marginBottom: 10, fontWeight: 700 }}>Shop</span>
            <Link to="/collection" style={{ fontSize: 14, padding: '4px 0' }}>The collection</Link>
            <Link to="/prototype"  style={{ fontSize: 14, padding: '4px 0' }}>Prototype from a photo</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontFamily: 'Manrope', fontSize: 13, color: 'var(--on-ink)', marginBottom: 10, fontWeight: 700 }}>Help</span>
            <Link to="/" style={{ fontSize: 14, padding: '4px 0' }}>Shipping and returns</Link>
            <Link to="/" style={{ fontSize: 14, padding: '4px 0' }}>Care for printed pieces</Link>
            <Link to="/" style={{ fontSize: 14, padding: '4px 0' }}>Contact us</Link>
          </div>
        </div>
      </div>

      <p style={{ maxWidth: 1240, margin: '48px auto 0', paddingTop: 22, borderTop: '1px solid var(--ink-line)', fontSize: 13 }}>
        © {new Date().getFullYear()} KALDASN. Innovation, determination and accuracy.
      </p>
    </footer>
  )
}
