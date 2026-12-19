import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDrawerStore } from '../../store/drawerStore'
import { useCartStore } from '../../store/cartStore'
import { ProductArt, PRODUCT_ART } from './ProductArt'

export default function CartDrawer() {
  const { open, closeDrawer } = useDrawerStore()
  const { items, total, removeItem, updateQuantity } = useCartStore()
  const navigate = useNavigate()

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  // ESC to close
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, closeDrawer])

  if (!open) return null

  const subtotal = total()

  const handleCheckout = () => {
    closeDrawer()
    navigate('/checkout')
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
      }}
    >
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(10,9,14,.66)',
          backdropFilter: 'blur(3px)',
        }}
      />

      {/* Panel */}
      <aside
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: 'min(430px, 100%)',
          background: 'var(--ash-2)',
          display: 'flex',
          flexDirection: 'column',
          animation: 'cartSlideIn .28s ease-out',
        }}
        aria-label="Cart"
      >
        <style>{`
          @keyframes cartSlideIn {
            from { transform: translateX(100%); }
            to   { transform: none; }
          }
        `}</style>

        {/* Head */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '24px 24px 18px',
          borderBottom: '1px solid var(--ash-line)',
        }}>
          <h2 style={{ fontSize: 28, margin: 0 }}>Your cart</h2>
          <button
            onClick={closeDrawer}
            aria-label="Close cart"
            style={{
              width: 38, height: 38, borderRadius: '50%',
              border: '1px solid var(--ash-line)',
              background: 'var(--ash-2)',
              fontSize: 22, lineHeight: 1,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 24px' }}>
          {items.length === 0 ? (
            <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--text-dim)' }}>
              <p>Your cart is empty.</p>
              <button
                onClick={() => { closeDrawer(); navigate('/collection') }}
                className="btn-gold"
                style={{ marginTop: 18 }}
              >
                Shop the collection
              </button>
            </div>
          ) : (
            items.map((item) => {
              const art = PRODUCT_ART[item.name]
              return (
                <div
                  key={item.product_id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '72px 1fr auto',
                    gap: 14,
                    padding: '16px 0',
                    borderBottom: '1px solid var(--ash-line)',
                    alignItems: 'center',
                  }}
                >
                  {/* Thumbnail */}
                  <div style={{
                    width: 72, height: 72,
                    borderRadius: 'var(--r-sm)',
                    overflow: 'hidden',
                    background: 'var(--ink)',
                    flexShrink: 0,
                  }}>
                    {item.image_url ? (
                      <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : art ? (
                      <ProductArt shape={art.shape} color={art.color} />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span className="wordmark" style={{ fontSize: 14, opacity: .3 }}>K</span>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div>
                    <h4 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 19, margin: 0, lineHeight: 1.2 }}>
                      {item.name}
                    </h4>
                    {/* Qty stepper */}
                    <div style={{
                      marginTop: 8,
                      display: 'inline-flex',
                      alignItems: 'center',
                      border: '1px solid var(--ash-line)',
                      borderRadius: 'var(--r-sm)',
                      background: 'var(--ash)',
                    }}>
                      <button
                        type="button"
                        aria-label="Less"
                        onClick={() => {
                          if (item.quantity <= 1) removeItem(item.product_id)
                          else updateQuantity(item.product_id, item.quantity - 1)
                        }}
                        style={{ width: 30, height: 30, background: 'none', border: 'none', fontSize: 15, cursor: 'pointer' }}
                      >
                        −
                      </button>
                      <span style={{ minWidth: 24, textAlign: 'center', fontWeight: 700, fontSize: 14 }}>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="More"
                        onClick={() => updateQuantity(item.product_id, Math.min(10, item.quantity + 1))}
                        style={{ width: 30, height: 30, background: 'none', border: 'none', fontSize: 15, cursor: 'pointer' }}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Price + Remove */}
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700 }}>
                      ₹{(item.unit_price * item.quantity).toLocaleString('en-IN')}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.product_id)}
                      style={{
                        display: 'block',
                        fontSize: 12,
                        marginTop: 6,
                        color: 'var(--text-dim)',
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        marginLeft: 'auto',
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '20px 24px 24px', borderTop: '1px solid var(--ash-line)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 14.5 }}>
              <span style={{ color: 'var(--text-dim)' }}>Subtotal</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 16px', fontSize: 17, fontWeight: 700 }}>
              <span>Total</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="btn-gold"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Check out
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
