import { useState, useRef, type FormEvent, type DragEvent } from 'react'
import { submitPrototype } from '../api/prototypes'

export default function PrototypePage() {
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (files: FileList | null) => {
    if (!files) return
    const arr = Array.from(files).slice(0, 6)
    setSelectedFiles(arr)
  }

  const handleDragOver = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = () => setDragOver(false)

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault()
    setDragOver(false)
    handleFileChange(e.dataTransfer.files)
    // Also update the hidden input so the form picks up the files
    if (fileInputRef.current && e.dataTransfer.files) {
      // DataTransfer isn't directly assignable; we store in state and append manually in submit
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    const form = e.currentTarget
    const formData = new FormData(form)

    // If files were drag-dropped (not via input), append them manually
    if (selectedFiles.length > 0 && fileInputRef.current && !fileInputRef.current.files?.length) {
      selectedFiles.forEach((f) => formData.append('images', f))
    }

    try {
      const result = await submitPrototype(formData)
      setSubmitted(result.id)
      setSelectedFiles([])
      form.reset()
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div style={{ maxWidth: 560, margin: '40px auto 120px', textAlign: 'center', padding: '0 24px' }}>
        <img src="/kaldasn-seal.png" alt="" style={{ width: 80, margin: '0 auto 22px' }} />
        <h2 style={{ fontSize: 44 }}>Request received</h2>
        <p style={{ color: 'var(--text-dim)', margin: '14px 0 8px' }}>Reference number: <strong>#{submitted}</strong></p>
        <p style={{ color: 'var(--text-dim)', marginBottom: 30, fontSize: 15 }}>
          Our team will review your submission and get back to you within two working days.
        </p>
        <button onClick={() => setSubmitted(null)} className="btn-gold">Submit another request</button>
      </div>
    )
  }

  return (
    <>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '56px clamp(18px,4vw,48px) 28px' }}>
        <h1 style={{ fontSize: 'clamp(34px,4.4vw,50px)' }}>Prototype from a photo</h1>
        <p style={{ color: 'var(--text-dim)', marginTop: 10, maxWidth: '62ch', fontSize: 16 }}>
          For businesses and makers. Share photos of your product, part or sketch and our team returns a printable prototype design, usually within two working days.
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ maxWidth: 1240, margin: '0 auto', padding: '12px clamp(18px,4vw,48px) 96px', display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 24, alignItems: 'start' }}>

        {/* Left col */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Business details */}
          <div className="panel">
            <h2 style={{ fontSize: 22, marginBottom: 18 }}>Business details</h2>
            <div className="field">
              <span>Contact person *</span>
              <input name="name" required placeholder="Who should we speak to" className="kaldasn-input" />
            </div>
            <div style={{ display: 'flex', gap: 14 }}>
              <div className="field" style={{ flex: 1 }}>
                <span>Business email *</span>
                <input name="email" type="email" required placeholder="team@business.com" className="kaldasn-input" />
              </div>
              <div className="field" style={{ flex: 1 }}>
                <span>Contact number</span>
                <input name="phone" type="tel" placeholder="10-digit mobile" className="kaldasn-input" />
              </div>
            </div>
            <div className="field">
              <span>Business name</span>
              <input name="company" placeholder="Registered or trading name" className="kaldasn-input" />
            </div>
          </div>

          {/* About the piece */}
          <div className="panel">
            <h2 style={{ fontSize: 22, marginBottom: 18 }}>About the piece</h2>
            <div className="field">
              <span>Category</span>
              <select name="category" className="kaldasn-input">
                <option value="">Choose a category</option>
                {['Product prototype', 'Replacement part', 'Figure or character', 'Architecture model', 'Packaging insert', 'Signage or display'].map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', gap: 14 }}>
              <div className="field" style={{ flex: 1 }}>
                <span>Quantity</span>
                <input name="quantity" type="number" min={1} defaultValue={1} className="kaldasn-input" />
              </div>
              <div className="field" style={{ flex: 1 }}>
                <span>Approx. size</span>
                <input name="size" placeholder="e.g. 12 × 8 × 5 cm" className="kaldasn-input" />
              </div>
            </div>
            <div className="field">
              <span>Description *</span>
              <textarea
                name="description"
                required
                rows={4}
                placeholder="What must stay the same, what can change, where it will be used…"
                className="kaldasn-input"
                style={{ resize: 'vertical' }}
              />
            </div>
          </div>
        </div>

        {/* Right col */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="panel">
            <h2 style={{ fontSize: 22, marginBottom: 18 }}>Photos</h2>
            <label
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                textAlign: 'center', cursor: 'pointer',
                border: `1.5px dashed ${dragOver ? 'var(--gold)' : 'var(--ash-line)'}`,
                borderRadius: 'var(--r-md)',
                padding: '40px 20px',
                color: 'var(--text-dim)',
                background: dragOver ? 'rgba(201,162,39,.06)' : 'var(--ash)',
                transition: 'border-color .2s, background .2s',
              }}
            >
              <input
                ref={fileInputRef}
                name="images"
                type="file"
                multiple
                accept="image/*,.pdf"
                style={{ display: 'none' }}
                onChange={(e) => handleFileChange(e.target.files)}
              />
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M12 16V4m0 0-5 5m5-5 5 5M4 20h16"/>
              </svg>
              <strong style={{ color: 'var(--text)', fontSize: 15 }}>Drop photos here or choose files</strong>
              <span style={{ fontSize: 13 }}>Up to 6 images. Front, side and top views help most.</span>
            </label>

            <p style={{ fontSize: 12.5, color: 'var(--text-dim)', marginTop: 8 }}>
              JPG, PNG, WEBP or PDF — max 10MB each
            </p>

            {/* Selected file list */}
            {selectedFiles.length > 0 && (
              <ul style={{ margin: '10px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
                {selectedFiles.map((f, i) => (
                  <li key={i} style={{ fontSize: 13, color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="var(--gold)" strokeWidth="1.8">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14,2 14,8 20,8"/>
                    </svg>
                    <span style={{ color: 'var(--text)' }}>{f.name}</span>
                    <span style={{ marginLeft: 'auto' }}>({(f.size / 1024).toFixed(0)} KB)</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {error && <p style={{ color: '#A33A2A', fontSize: 13.5 }}>{error}</p>}

          <button type="submit" disabled={submitting} className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
            {submitting ? 'Submitting…' : 'Request prototype'}
          </button>
        </div>
      </form>
    </>
  )
}
