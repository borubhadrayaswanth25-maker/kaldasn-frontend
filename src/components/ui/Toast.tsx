import { useEffect, useRef, useState } from 'react'
import { useToastStore } from '../../store/toastStore'

export default function Toast() {
  const { message, hide } = useToastStore()
  const [visible, setVisible] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!message) return
    setVisible(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setVisible(false)
      setTimeout(hide, 260)
    }, 2600)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [message, hide])

  if (!message) return null

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        left: '50%',
        bottom: 'calc(28px + env(safe-area-inset-bottom, 0px))',
        transform: visible ? 'translate(-50%, 0)' : 'translate(-50%, 20px)',
        background: 'var(--ink)',
        color: 'var(--on-ink)',
        border: '1px solid rgba(228,195,106,.4)',
        padding: '13px 22px',
        borderRadius: 'var(--r-sm)',
        fontSize: 14,
        fontWeight: 600,
        zIndex: 90,
        opacity: visible ? 1 : 0,
        pointerEvents: 'none',
        transition: 'opacity .25s, transform .25s',
        whiteSpace: 'nowrap',
      }}
    >
      {message}
    </div>
  )
}
