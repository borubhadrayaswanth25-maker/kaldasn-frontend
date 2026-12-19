import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getProduct } from '../api/products'
import { useCartStore } from '../store/cartStore'
import { useToastStore } from '../store/toastStore'
import { ProductArt, PRODUCT_ART } from '../components/ui/ProductArt'

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const addItem   = useCartStore((s) => s.addItem)
  const showToast = useToastStore((s) => s.show)
  const [qty, setQty] = useState(1)
  const [view, setView] = useState<0 | 1 | 2>(0)

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(Number(id)),
    enabled: !!id,
  })

  if (isLoading) return (
    <div style={{ display: 'flex', minHeight: '50vh', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: 'var(--text-dim)' }}>Loading…</p>
    </div>
  )

  if (isError || !product) return (
    <div style={{ display: 'flex', minHeight: '50vh', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#A33A2A' }}>Product not found.</p>
    </div>
  )

  const handleAdd = () => {
    addItem({ product_id: product.id, name: product.name, quantity: qty, unit_price: product.price, image_url: product.image_url })
    showToast(`Added to cart: ${product.name}`)
  }

  const art = PRODUCT_ART[product.name]

  return (
    <div style={{ maxWidth: 1240, margin: '0 auto', padding: '40px clamp(18px,4vw,48px) 96px' }}>
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        style={{ background: 'none', border: 'none', color: 'var(--text-dim)', fontSize: 14, marginBottom: 36, padding: 0, cursor: 'pointer' }}
      >
        ← Back
      </button>

      {/* Product grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', borderRadius: 'var(--r-lg)', overflow: 'hidden', background: 'var(--ash-2)', border: '1px solid var(--ash-line)' }}>
        {/* Gallery */}
        <div style={{ background: 'var(--ink)', padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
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

          {/* Three-view thumbnails */}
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
            <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--gold-deep)' }}>{product.category}</p>
          )}
          <h1 style={{ fontSize: 40, marginTop: 6 }}>{product.name}</h1>
          <p style={{ fontSize: 22, fontWeight: 700, marginTop: 10 }}>₹{product.price.toLocaleString('en-IN')}</p>

          {product.description && (
            <p style={{ color: 'var(--text-dim)', marginTop: 18, lineHeight: 1.7 }}>{product.description}</p>
          )}

          {/* The significance */}
          {product.significance && (
            <div style={{ marginTop: 22, padding: '18px 20px', borderLeft: '2px solid var(--gold)', background: 'var(--ash)', borderRadius: '0 var(--r-sm) var(--r-sm) 0' }}>
              <h3 style={{ fontSize: 19, marginBottom: 6 }}>The significance</h3>
              <p style={{ color: 'var(--text-dim)', fontSize: 14.5, lineHeight: 1.6 }}>{product.significance}</p>
            </div>
          )}

          {/* Specs */}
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
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--ash-line)', borderRadius: 'var(--r-sm)', background: 'var(--ash)' }}>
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
              onClick={handleAdd}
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
