import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getOrder } from '../api/orders'

export default function OrderConfirmationPage() {
  const { id } = useParams<{ id: string }>()

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', id],
    queryFn: () => getOrder(Number(id)),
    enabled: !!id,
  })

  if (isLoading) return (
    <div style={{ display: 'flex', minHeight: '50vh', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: 'var(--text-dim)' }}>Loading…</p>
    </div>
  )

  return (
    <div style={{ maxWidth: 560, margin: '40px auto 120px', textAlign: 'center', padding: '0 24px' }}>
      {/* Seal */}
      <img src="/kaldasn-seal.png" alt="" style={{ width: 120, margin: '0 auto 22px' }} />

      <h2 style={{ fontSize: 44 }}>Order placed</h2>
      <p style={{ color: 'var(--text-dim)', margin: '14px 0 30px' }}>
        {order
          ? `Order #${order.id} confirmed for ${order.customer_name}. We'll start printing and send you a shipping update within 2–3 working days.`
          : 'Your order has been placed.'}
      </p>

      {order && (
        <div className="panel" style={{ textAlign: 'left', marginBottom: 30 }}>
          {[
            ['Name', order.customer_name],
            ['Email', order.customer_email],
            ['Total', `₹${order.total_amount.toLocaleString('en-IN')}`],
            ['Status', order.status],
          ].map(([label, val]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--ash-line)', fontSize: 14.5 }}>
              <span style={{ color: 'var(--text-dim)' }}>{label}</span>
              <span style={{ fontWeight: 600 }}>{val}</span>
            </div>
          ))}
        </div>
      )}

      <Link to="/collection" className="btn-gold">Continue shopping</Link>
    </div>
  )
}
