import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

type AuthTab = 'login' | 'signup'

export default function LoginPage() {
  const [tab, setTab] = useState<AuthTab>('login')

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', minHeight: 'calc(100vh - 72px)' }}>
      {/* Left art panel */}
      <div style={{
        background: 'radial-gradient(circle at 50% 42%, #1B3F44 0%, #15292C 26%, #141620 58%, var(--ink) 100%)',
        color: 'var(--on-ink)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '56px 32px', textAlign: 'center',
      }}>
        <img src="/kaldasn-seal.png" alt="KALDASN seal"
          style={{ width: 'min(300px, 60%)', filter: 'drop-shadow(0 20px 50px rgba(0,0,0,.55))' }} />
        <p className="wordmark" style={{ fontSize: 'clamp(26px,3vw,36px)', marginTop: 32 }}>KALDASN</p>
        <p style={{ color: 'var(--on-ink-dim)', marginTop: 14, maxWidth: '36ch', fontSize: 15 }}>
          Innovation, determination and accuracy, in every piece we print.
        </p>
      </div>

      {/* Right auth panel */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px', background: 'var(--ash-2)' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          {/* Tabs */}
          <div style={{ display: 'flex', gap: 28, borderBottom: '1px solid var(--ash-line)', marginBottom: 34 }}>
            {(['login', 'signup'] as AuthTab[]).map((t) => (
              <button key={t} type="button" onClick={() => setTab(t)} style={{
                background: 'none', border: 'none', padding: '0 0 12px', fontSize: 15, fontWeight: 600,
                color: tab === t ? 'var(--text)' : 'var(--text-dim)',
                borderBottom: `2px solid ${tab === t ? 'var(--gold)' : 'transparent'}`,
                marginBottom: -1, cursor: 'pointer', transition: 'color .15s, border-color .15s',
              }}>
                {t === 'login' ? 'Sign in' : 'Create account'}
              </button>
            ))}
          </div>

          {tab === 'login' ? <LoginForm /> : <SignupForm />}
        </div>
      </div>
    </div>
  )
}

function LoginForm() {
  const navigate = useNavigate()
  const [step, setStep] = useState<'id' | 'otp'>('id')
  const [contactVal, setContactVal] = useState('')
  const [error, setError] = useState('')
  const otpRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (!contactVal.trim()) { setError('Enter a valid email address or a 10-digit mobile number.'); return }
    setError('')
    setStep('otp')
  }

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault()
    const code = otpRefs.current.map(i => i?.value ?? '').join('')
    if (code.length < 6) { setError('Enter all 6 digits of the code.'); return }
    setError('')
    navigate('/')
  }

  const handleOtpInput = (i: number, e: React.ChangeEvent<HTMLInputElement>) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(-1)
    if (e.target.value && otpRefs.current[i + 1]) otpRefs.current[i + 1]?.focus()
  }

  const handleOtpKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !e.currentTarget.value && otpRefs.current[i - 1])
      otpRefs.current[i - 1]?.focus()
  }

  return (
    <form onSubmit={step === 'id' ? handleSendCode : handleVerify} noValidate>
      <h2 style={{ fontSize: 36, marginBottom: 0 }}>Welcome back</h2>
      <p style={{ color: 'var(--text-dim)', margin: '8px 0 28px', fontSize: 15 }}>
        We'll send a one-time code to your email or mobile.
      </p>

      <div className="field">
        <span>Email or mobile number</span>
        <input
          type="text"
          value={contactVal}
          onChange={e => setContactVal(e.target.value)}
          placeholder="name@email.com or 98xxxxxx10"
          autoComplete="username"
          disabled={step === 'otp'}
          className="kaldasn-input"
        />
      </div>

      {/* OTP inputs — shown after Send code */}
      {step === 'otp' && (
        <div style={{ marginBottom: 18 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-dim)', display: 'block', marginBottom: 8 }}>
            Enter the 6-digit code
          </span>
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            {Array.from({ length: 6 }, (_, i) => (
              <input
                key={i}
                ref={el => { otpRefs.current[i] = el }}
                inputMode="numeric"
                maxLength={1}
                aria-label={`Digit ${i + 1}`}
                onChange={e => handleOtpInput(i, e)}
                onKeyDown={e => handleOtpKey(i, e)}
                className="kaldasn-input"
                style={{ width: 48, height: 56, padding: 0, textAlign: 'center', fontSize: 22, fontWeight: 600 }}
              />
            ))}
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-dim)', marginTop: 8 }}>
            Code sent.{' '}
            <button type="button" onClick={() => { otpRefs.current.forEach(i => { if (i) i.value = '' }); otpRefs.current[0]?.focus() }}
              style={{ background: 'none', border: 'none', padding: 0, fontWeight: 600, color: 'var(--gold-deep)', cursor: 'pointer' }}>
              Resend code
            </button>
          </p>
        </div>
      )}

      {error && <p style={{ color: '#A33A2A', fontSize: 13.5, marginBottom: 12 }}>{error}</p>}

      <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}>
        {step === 'id' ? 'Send code' : 'Verify and sign in'}
      </button>

      {/* Footer */}
      <div style={{ marginTop: 26, paddingTop: 20, borderTop: '1px solid var(--ash-line)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
        <button type="button" onClick={() => navigate('/')}
          style={{ background: 'none', border: 'none', padding: 0, fontWeight: 600, color: 'var(--gold-deep)', cursor: 'pointer', fontSize: 14 }}>
          Continue as guest
        </button>
        <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--ash-line)', display: 'inline-block' }} />
        <button type="button"
          style={{ background: 'none', border: 'none', padding: 0, fontWeight: 500, color: 'var(--text-dim)', cursor: 'pointer', fontSize: 14 }}>
          Sign in as admin
        </button>
      </div>
    </form>
  )
}

function SignupForm() {
  const navigate = useNavigate()
  return (
    <form onSubmit={e => { e.preventDefault(); navigate('/') }} noValidate>
      <h2 style={{ fontSize: 36, marginBottom: 0 }}>Create your account</h2>
      <p style={{ color: 'var(--text-dim)', margin: '8px 0 28px', fontSize: 15 }}>
        Track orders, save designs and check out faster.
      </p>

      <div className="field">
        <span>Full name</span>
        <input name="name" autoComplete="name" placeholder="Your name" className="kaldasn-input" />
      </div>
      <div className="field">
        <span>Mobile number</span>
        <input name="phone" type="tel" autoComplete="tel" placeholder="10-digit mobile" className="kaldasn-input" />
      </div>
      <div className="field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" placeholder="name@email.com" className="kaldasn-input" />
      </div>

      <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}>
        Create account
      </button>

      <div style={{ marginTop: 26, paddingTop: 20, borderTop: '1px solid var(--ash-line)', display: 'flex', justifyContent: 'center', fontSize: 13.5, color: 'var(--text-dim)' }}>
        Already have an account? Use the Sign in tab above.
      </div>
    </form>
  )
}
