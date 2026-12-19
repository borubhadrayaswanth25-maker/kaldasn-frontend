import { useEffect, useState } from 'react'
import type { Product } from '../../types'
import { ProductArt, PRODUCT_ART } from './ProductArt'
import { useCartStore } from '../../store/cartStore'
import { useToastStore } from '../../store/toastStore'

interface Props {
  product: Product | null
  onClose: () => void
}

export default function ProductModal({ product, onClose }: Props) {
  const addItem = useCartStore((s) => s.addItem)
  const showToast = useToastStore((s) => s.show)
  const [qty, setQty] = useState(1)
  const [view, setView] = useState<0 | 1 | 2>(0)

  // Reset state when product changes
  useEffect(() => {
    if (product) {
      setQty(1)
      setView(0)
    }
  }, [product])

  // Lock scroll + ESC handler
  useEffect(() => {
    if (!product) return
    document.body.style.overflow = 'hidden'
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handler)
    }
  }, [product, onClose])

  if (!product) return null

  const art = PRODUCT_ART[product.name]

  const handleAddToCart = () => {
    addItem({
      product_id: product.id,
      name: product.name,
      quantity: qty,
      unit_price: product.price,
      image_url: product.image_url,
    })
    showToast(`Added to cart: ${product.name}`)
    onClose()
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pm-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(10,9,14,.66)',
          backdropFilter: 'blur(3px)',
        }}
      />

      {/* Card */}
      <div
        style={{
          position: 'relative',
          width: 'min(1040px, 100%)',
          maxHeight: 'calc(100vh - 40px)',
          overflowY: 'auto',
          background: 'var(--ash-2)',
          borderRadius: 'var(--r-lg)',
          display: 'grid',
          gridTemplateColumns: '1.05fr 1fr',
          animation: 'pmPop .25s ease-out',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <style>{`
          @keyframes pmPop {
            from { opacity: 0; transform: translateY(10px) scale(.99); }
            to   { opacity: 1; transform: none; }
          }
        `}</style>

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute',
            top: 14,
            right: 16,
            zIndex: 2,
            width: 38,
            height: 38,
            borderRadius: '50%',
            border: '1px solid var(--ash-line)',
            background: 'var(--ash-2)',
            fontSize: 22,
            lineHeight: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          ×
        </button>

        {/* Gallery */}
        <div style={{
          background: 'var(--ink)',
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          borderRadius: 'var(--r-lg) 0 0 var(--r-lg)',
        }}>
          {/* Main view */}
          <div style={{ aspectRatio: '1/1', borderRadius: 'var(--r-md)', overflow: 'hidden', background: 'rgba(255,255,255,.04)' }}>
            {product.image_url ? (
              <img src={product.image_url} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : art ? (
              <ProductArt shape={art.shape} color={art.color} view={view} />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="wordmark" style={{ fontSize: 48, opacity: .15 }}>K</span>
              </div>
            )}
          </div>

          {/* Thumbnails — only when we have SVG art */}
          {art && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {([0, 1, 2] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-label={['Front view', 'Side view', 'Detail view'][v]}
                  onClick={() => setView(v)}
                  style={{
                    padding: 0,
                    border: `1.5px solid ${view === v ? 'var(--gold)' : 'transparent'}`,
                    borderRadius: 'var(--r-sm)',
                    overflow: 'hidden',
                    background: 'none',
                    aspectRatio: '1/1',
                    cursor: 'pointer',
                    opacity: view === v ? 1 : 0.65,
                    transition: 'border-color .15s, opacity .15s',
                  }}
                >
                  <ProductArt shape={art.shape} color={art.color} view={v} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: '40px 38px', display: 'flex', flexDirection: 'column' }}>
          {product.category && (
            <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--gold-deep)', margin: 0 }}>
              {product.category}
            </p>
          )}
          <h2 id="pm-title" style={{ fontSize: 40, marginTop: 6 }}>{product.name}</h2>
          <p style={{ fontSize: 22, fontWeight: 700, marginTop: 10 }}>
            ₹{product.price.toLocaleString('en-IN')}
          </p>

          {product.description && (
            <p style={{ color: 'var(--text-dim)', marginTop: 18, lineHeight: 1.7 }}>{product.description}</p>
          )}

          {/* "The significance" panel — poetic copy from the original */}
          {product.significance && (
            <div style={{
              marginTop: 22,
              padding: '18px 20px',
              borderLeft: '2px solid var(--gold)',
              background: 'var(--ash)',
              borderRadius: '0 var(--r-sm) var(--r-sm) 0',
            }}>
              <h3 style={{ fontSize: 19, marginBottom: 6 }}>The significance</h3>
              <p style={{ color: 'var(--text-dim)', fontSize: 14.5, lineHeight: 1.6 }}>{product.significance}</p>
            </div>
          )}

          {/* Specs grid */}
          {product.specs && (() => {
            try {
              const entries = Object.entries(JSON.parse(product.specs)) as [string, string][]
              return (
                <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '8px 20px', margin: '22px 0 0', fontSize: 14 }}>
                  {entries.map(([k, v]) => (
                    <>
                      <dt key={`dt-${k}`} style={{ color: 'var(--text-dim)' }}>{k}</dt>
                      <dd key={`dd-${k}`} style={{ margin: 0, fontWeight: 600 }}>{v}</dd>
                    </>
                  ))}
                </dl>
              )
            } catch { return null }
          })()}

          {/* Buy */}
          <div style={{ display: 'flex', gap: 14, marginTop: 28 }}>
            {/* Qty stepper */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid var(--ash-line)',
              borderRadius: 'var(--r-sm)',
              background: 'var(--ash)',
            }}>
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                style={{ width: 40, height: 44, background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }}
              >
                −
              </button>
              <span style={{ minWidth: 28, textAlign: 'center', fontWeight: 700 }}>{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                style={{ width: 40, height: 44, background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }}
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.in_stock}
              className="btn-gold"
              style={{ flex: 1 }}
            >
              {product.in_stock ? 'Add to cart' : 'Out of stock'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
