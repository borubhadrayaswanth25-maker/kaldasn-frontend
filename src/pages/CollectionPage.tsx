import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getProducts } from '../api/products'
import { ProductArt, PRODUCT_ART } from '../components/ui/ProductArt'
import ProductModal from '../components/ui/ProductModal'
import { useCartStore } from '../store/cartStore'
import { useToastStore } from '../store/toastStore'
import type { Product } from '../types'

const ALL = 'All pieces'

export default function CollectionPage() {
  const [activeCat, setActiveCat] = useState(ALL)
  const [search, setSearch]       = useState('')
  const [sort, setSort]           = useState('featured')
  const [modalProduct, setModalProduct] = useState<Product | null>(null)

  const addItem    = useCartStore((s) => s.addItem)
  const showToast  = useToastStore((s) => s.show)

  const { data: products = [], isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  })

  const CAT_ORDER = ['All pieces', 'Collectibles', 'Characters', 'Tabletop & games', 'Home decor', 'Desk & utility', 'Architecture']
  const cats = CAT_ORDER.filter((c) =>
    c === ALL || products.some((p) => p.category === c)
  )

  const countFor = (cat: string) =>
    cat === ALL ? products.length : products.filter((p) => p.category === cat).length

  const filtered = products
    .filter((p) => activeCat === ALL || p.category === activeCat)
    .filter((p) => !search || (p.name + ' ' + (p.category ?? '') + ' ' + (p.material ?? '')).toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'low')  return a.price - b.price
      if (sort === 'high') return b.price - a.price
      return 0
    })

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      product_id: product.id,
      name: product.name,
      quantity: 1,
      unit_price: product.price,
      image_url: product.image_url,
    })
    showToast(`Added to cart: ${product.name}`)
  }

  return (
    <>
      {/* Page head */}
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '56px clamp(18px,4vw,48px) 28px' }}>
        <h1 style={{ fontSize: 'clamp(34px,4.4vw,50px)' }}>The collection</h1>
        <p style={{ color: 'var(--text-dim)', marginTop: 10, maxWidth: '62ch', fontSize: 16 }}>
          Studio-finished pieces, printed to order and shipped across India.
        </p>
      </div>

      <div style={{
        maxWidth: 1240, margin: '0 auto',
        padding: '12px clamp(18px,4vw,48px) 96px',
        display: 'grid', gridTemplateColumns: '220px 1fr', gap: 44,
      }}>

        {/* ── Sidebar ───────────────────────────────────────────────── */}
        <aside style={{ position: 'sticky', top: 'calc(72px + 24px)', alignSelf: 'start' }}>
          <p style={{ fontFamily: 'Manrope', fontSize: 13, fontWeight: 700, color: 'var(--text-dim)', marginBottom: 14 }}>
            Categories
          </p>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
            {cats.map((cat) => {
              const isOn = cat === activeCat
              return (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => setActiveCat(cat)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      background: isOn ? 'var(--ink)' : 'none',
                      border: 'none',
                      padding: '10px 14px',
                      borderRadius: 'var(--r-sm)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: 14.5,
                      color: isOn ? 'var(--on-ink)' : 'var(--text-dim)',
                      cursor: 'pointer',
                      transition: 'background .15s, color .15s',
                    }}
                    onMouseEnter={(e) => {
                      if (!isOn) {
                        (e.currentTarget as HTMLButtonElement).style.background = 'var(--ash-2)'
                        ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text)'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isOn) {
                        (e.currentTarget as HTMLButtonElement).style.background = 'none'
                        ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-dim)'
                      }
                    }}
                  >
                    <span>{cat}</span>
                    <span style={{ fontSize: 12.5, opacity: .75, color: isOn ? 'var(--gold-hi)' : undefined }}>
                      {countFor(cat)}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </aside>

        {/* ── Main ──────────────────────────────────────────────────── */}
        <div>
          {/* Search + sort toolbar */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
            <label style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center' }}>
              <svg style={{ position: 'absolute', left: 14, color: 'var(--text-dim)', pointerEvents: 'none' }}
                viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7">
                <circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>
              </svg>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pieces"
                className="kaldasn-input"
                style={{ paddingLeft: 40 }}
              />
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="kaldasn-input"
              style={{ width: 220 }}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </div>

          {/* States */}
          {isLoading && (
            <p style={{ color: 'var(--text-dim)', padding: '40px 0', textAlign: 'center' }}>Loading…</p>
          )}
          {isError && (
            <p style={{ color: '#A33A2A', padding: '40px 0', textAlign: 'center' }}>
              Could not load products. Is the backend running?
            </p>
          )}
          {!isLoading && !isError && filtered.length === 0 && (
            <p style={{ color: 'var(--text-dim)', padding: '40px 0', textAlign: 'center' }}>
              {search
                ? 'No pieces match that search. Try another word or clear the category.'
                : 'No pieces in this category yet.'}
            </p>
          )}

          {/* Product grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
            {filtered.map((product) => {
              const art = PRODUCT_ART[product.name]
              return (
                <div
                  key={product.id}
                  className="card-ash"
                  style={{ display: 'flex', flexDirection: 'column', cursor: 'pointer', textAlign: 'left', textDecoration: 'none' }}
                  onClick={() => setModalProduct(product)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setModalProduct(product) }}
                >
                  {/* Art */}
                  <div style={{ aspectRatio: '1/1', background: 'var(--ink)', position: 'relative' }}>
                    {product.image_url ? (
                      <img src={product.image_url} alt={product.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : art ? (
                      <ProductArt shape={art.shape} color={art.color} />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span className="wordmark" style={{ fontSize: 20, opacity: .3 }}>K</span>
                      </div>
                    )}

                    {/* Badge */}
                    {art?.badge && (
                      <span style={{
                        position: 'absolute', top: 12, left: 12,
                        fontSize: 11.5, fontWeight: 700, padding: '4px 10px', borderRadius: 20,
                        background: 'rgba(18,16,25,.8)', color: 'var(--gold-hi)',
                        border: '1px solid rgba(228,195,106,.35)',
                      }}>
                        {art.badge}
                      </span>
                    )}

                    {/* Out of stock */}
                    {!product.in_stock && (
                      <span style={{
                        position: 'absolute', top: 12, right: 12,
                        fontSize: 11.5, fontWeight: 700, padding: '4px 10px', borderRadius: 20,
                        background: 'rgba(18,16,25,.8)', color: 'var(--gold-hi)',
                        border: '1px solid rgba(228,195,106,.35)',
                      }}>
                        Out of stock
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
                    <h3 style={{ fontSize: 22 }}>{product.name}</h3>
                    {product.category && (
                      <span style={{ fontSize: 13, color: 'var(--text-dim)' }}>
                        {product.category}{product.material ? ` · ${product.material}` : ''}
                      </span>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 14 }}>
                      <span style={{ fontWeight: 700, fontSize: 16 }}>
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={(e) => handleAddToCart(e, product)}
                        disabled={!product.in_stock}
                        style={{
                          fontSize: 13, fontWeight: 700, padding: '8px 14px',
                          borderRadius: 'var(--r-sm)',
                          border: '1px solid var(--gold)',
                          background: 'none', color: 'var(--gold-deep)',
                          cursor: product.in_stock ? 'pointer' : 'not-allowed',
                          opacity: product.in_stock ? 1 : 0.4,
                          transition: 'background .15s, color .15s',
                        }}
                        onMouseEnter={(e) => {
                          if (product.in_stock) {
                            (e.currentTarget as HTMLButtonElement).style.background = 'var(--gold)'
                            ;(e.currentTarget as HTMLButtonElement).style.color = '#1B1406'
                          }
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.background = 'none'
                          ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--gold-deep)'
                        }}
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Product modal */}
      <ProductModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
      />
    </>
  )
}
