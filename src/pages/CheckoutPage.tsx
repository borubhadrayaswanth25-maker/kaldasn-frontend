import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { createOrder } from '../api/orders'

const PAY_OPTIONS = [
  { value: 'UPI',              label: 'UPI',              sub: 'GPay, PhonePe, Paytm' },
  { value: 'Card',             label: 'Card',             sub: 'Credit or debit' },
  { value: 'Net banking',      label: 'Net banking',      sub: 'All major banks' },
  { value: 'Cash on delivery', label: 'Cash on delivery', sub: 'Orders under ₹5,000' },
]

export default function CheckoutPage() {
  const { items, total, clearCart } = useCartStore()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedPay, setSelectedPay] = useState('UPI')

  if (items.length === 0) {
    return (
      <div style={{ display: 'flex', minHeight: '60vh', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 32 }}>Your cart is empty</h2>
        <p style={{ color: 'var(--text-dim)', marginTop: 12, marginBottom: 32 }}>Head to the collection to find something you like.</p>
        <button onClick={() => navigate('/collection')} className="btn-gold">Browse collection</button>
      </div>
    )
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    const data = new FormData(e.currentTarget)
    try {
      const order = await createOrder({
        customer_name: data.get('name') as string,
        customer_email: data.get('email') as string,
        customer_phone: data.get('phone') as string,
        shipping_address: `${data.get('address')}, ${data.get('city')} - ${data.get('pin')}`,
        items: items.map((i) => ({ product_id: i.product_id, quantity: i.quantity, unit_price: i.unit_price, color: i.color })),
      })
      clearCart()
      navigate(`/order/${order.id}`)
    } catch {
      setError('Could not place order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const subtotal   = total()
  const shipping   = subtotal >= 2999 ? 0 : 149
  const gst        = Math.round(subtotal * 0.18)
  const grandTotal = subtotal + shipping + gst

  return (
    <>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '56px clamp(18px,4vw,48px) 28px' }}>
        <h1 style={{ fontSize: 'clamp(34px,4.4vw,50px)' }}>Checkout</h1>
      </div>

      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '12px clamp(18px,4vw,48px) 96px', display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 24, alignItems: 'start' }}>

        {/* Checkout form — submit button lives INSIDE this form */}
        <form id="checkoutForm" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="panel">
            <h2 style={{ fontSize: 22, marginBottom: 18 }}>Delivery</h2>
            <div style={{ display: 'flex', gap: 14 }}>
              <div className="field" style={{ flex: 1 }}>
                <span>Full name *</span>
                <input name="name" required autoComplete="name" className="kaldasn-input" />
              </div>
              <div className="field" style={{ flex: 1 }}>
                <span>Mobile *</span>
                <input name="phone" type="tel" required autoComplete="tel" className="kaldasn-input" />
              </div>
            </div>
            <div className="field">
              <span>Email *</span>
              <input name="email" type="email" required autoComplete="email" className="kaldasn-input" />
            </div>
            <div className="field">
              <span>Address *</span>
              <input name="address" required autoComplete="street-address" placeholder="House, street, area" className="kaldasn-input" />
            </div>
            <div style={{ display: 'flex', gap: 14 }}>
              <div className="field" style={{ flex: 1 }}>
                <span>City *</span>
                <input name="city" required autoComplete="address-level2" className="kaldasn-input" />
              </div>
              <div className="field" style={{ flex: 1 }}>
                <span>PIN code *</span>
                <input name="pin" required inputMode="numeric" maxLength={6} autoComplete="postal-code" className="kaldasn-input" />
              </div>
            </div>
          </div>

          <div className="panel">
            <h2 style={{ fontSize: 22, marginBottom: 18 }}>Payment</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {PAY_OPTIONS.map((opt) => {
                const isSelected = selectedPay === opt.value
                return (
                  <label
                    key={opt.value}
                    style={{ cursor: 'pointer', position: 'relative' }}
                  >
                    <input
                      type="radio"
                      name="pay"
                      value={opt.value}
                      checked={isSelected}
                      onChange={() => setSelectedPay(opt.value)}
                      style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
                    />
                    <span style={{
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '16px 18px',
                      border: `1px solid ${isSelected ? 'var(--gold)' : 'var(--ash-line)'}`,
                      borderRadius: 'var(--r-sm)',
                      background: isSelected ? 'rgba(201,162,39,.08)' : 'var(--ash)',
                      transition: 'border-color .15s, background .15s',
                    }}>
                      <strong>{opt.label}</strong>
                      <span style={{ fontStyle: 'normal', fontSize: 12.5, color: 'var(--text-dim)' }}>{opt.sub}</span>
                    </span>
                  </label>
                )
              })}
            </div>
          </div>

          {error && <p style={{ color: '#A33A2A', fontSize: 13.5 }}>{error}</p>}

          {/* Submit button is inside the form */}
          <button
            type="submit"
            disabled={submitting}
            className="btn-gold"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            {submitting ? 'Placing order…' : 'Pay and place order'}
          </button>
          <p style={{ fontSize: 12.5, color: 'var(--text-dim)', textAlign: 'center' }}>
            Secure payment. Free shipping over ₹2,999.
          </p>
        </form>

        {/* Summary sidebar */}
        <aside className="panel" style={{ position: 'sticky', top: 'calc(72px + 24px)' }}>
          <h2 style={{ fontSize: 22, marginBottom: 18 }}>Order summary</h2>

          <div style={{ marginBottom: 12 }}>
            {items.map((item) => (
              <div key={item.product_id} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--ash-line)', fontSize: 14.5 }}>
                <span style={{ color: 'var(--text-dim)' }}>{item.name} × {item.quantity}</span>
                <span>₹{(item.unit_price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 14.5 }}>
            <span style={{ color: 'var(--text-dim)' }}>Subtotal</span>
            <span>₹{subtotal.toLocaleString('en-IN')}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 14.5 }}>
            <span style={{ color: 'var(--text-dim)' }}>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 14.5 }}>
            <span style={{ color: 'var(--text-dim)' }}>GST (18%)</span>
            <span>₹{gst.toLocaleString('en-IN')}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 16px', fontSize: 17, fontWeight: 700 }}>
            <span>Total</span>
            <span>₹{grandTotal.toLocaleString('en-IN')}</span>
          </div>
        </aside>
      </div>
    </>
  )
}
