import { Link, NavLink } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'
import { useDrawerStore } from '../../store/drawerStore'

export default function Navbar() {
  const itemCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0))
  const openDrawer = useDrawerStore((s) => s.openDrawer)

  return (
    <header
      style={{
        position: 'sticky', top: 0, zIndex: 40,
        height: 72,
        display: 'flex', alignItems: 'center', gap: 40,
        padding: '0 clamp(18px, 4vw, 48px)',
        background: 'rgba(18,16,25,0.94)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--ink-line)',
        color: 'var(--on-ink)',
      }}
    >
      {/* Brand */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <img src="/kaldasn-seal.png" alt="" style={{ width: 40, height: 40 }} />
        <span className="wordmark" style={{ fontSize: 17 }}>KALDASN</span>
      </Link>

      {/* Nav links */}
      <nav style={{ display: 'flex', gap: 32, fontSize: 14.5, color: 'var(--on-ink-dim)' }}>
        {[
          { to: '/collection', label: 'Shop' },
          { to: '/prototype',  label: 'Prototype from photo' },
        ].map(({ to, label }) => (
          <NavLink
            key={label}
            to={to}
            style={({ isActive }) => ({
              color: isActive ? 'var(--on-ink)' : undefined,
              position: 'relative',
              paddingBottom: 4,
              transition: 'color .2s',
              borderBottom: isActive ? '1.5px solid var(--gold)' : '1.5px solid transparent',
            })}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Right side: Sign in + Cart */}
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 18 }}>
        <NavLink
          to="/login"
          style={({ isActive }) => ({
            fontSize: 14,
            fontWeight: 600,
            color: isActive ? 'var(--on-ink)' : 'var(--on-ink-dim)',
            transition: 'color .2s',
            paddingBottom: 4,
            borderBottom: isActive ? '1.5px solid var(--gold)' : '1.5px solid transparent',
          })}
        >
          Sign in
        </NavLink>

        {/* Cart icon — opens drawer */}
        <button
          type="button"
          onClick={openDrawer}
          aria-label="Open cart"
          style={{
            position: 'relative',
            background: 'none',
            border: 'none',
            color: 'var(--on-ink)',
            padding: 8,
            display: 'flex',
            borderRadius: '50%',
            cursor: 'pointer',
          }}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M5 7h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Z"/>
            <path d="M9 7V6a3 3 0 0 1 6 0v1"/>
          </svg>
          {itemCount > 0 && (
            <span style={{
              position: 'absolute', top: 0, right: -2,
              minWidth: 18, height: 18, padding: '0 5px',
              borderRadius: 9,
              background: 'var(--gold)', color: '#1B1406',
              fontSize: 11, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
