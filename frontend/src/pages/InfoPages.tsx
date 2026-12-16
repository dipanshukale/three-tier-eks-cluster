import { useState } from 'react'
import { ArrowRight, CheckCircle2, Search, ShieldCheck } from 'lucide-react'

export function QualityPage() {
  return (
    <section className="content-page quality-page">
      <header className="content-header"><p className="eyebrow">Quality and safety</p><h1>Confidence, recorded.</h1></header>
      <div className="quality-grid">
        {[
          ['01', 'Receiving', 'Temperature, appearance and identity are recorded before acceptance.'],
          ['02', 'Laboratory', 'Fat, SNF, acidity and hygiene checks are linked to the milk lot.'],
          ['03', 'Processing', 'Parameters are captured against equipment and batch context.'],
          ['04', 'Release', 'Quality approval controls whether a finished lot reaches inventory.'],
        ].map(([number, title, text]) => (
          <article key={number}><span>{number}</span><ShieldCheck /><h2>{title}</h2><p>{text}</p></article>
        ))}
      </div>
    </section>
  )
}

export function TracePage() {
  const [code, setCode] = useState('')
  const [submitted, setSubmitted] = useState(false)
  return (
    <section className="content-page trace-page">
      <header className="content-header"><p className="eyebrow">Batch traceability</p><h1>Where did this batch begin?</h1></header>
      <form className="trace-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
        <label><Search size={18} /><input value={code} onChange={(event) => setCode(event.target.value)} placeholder="Enter batch ID, for example DF-PN-2048" /></label>
        <button className="button button-dark">Trace batch <ArrowRight size={17} /></button>
      </form>
      {submitted && (
        <div className="trace-result">
          <div className="trace-status"><CheckCircle2 /><div><small>Demonstration lookup</small><strong>{code || 'DF-PN-2048'}</strong></div></div>
          <div className="trace-timeline">
            {['Farm collection', 'Laboratory release', 'Manufacturing', 'Cold inventory', 'Out for delivery'].map((step, index) => (
              <div key={step}><i>{index + 1}</i><span>{step}</span><small>Demo record</small></div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export function CartPage() {
  return (
    <section className="content-page cart-page">
      <header className="content-header"><p className="eyebrow">Shopping basket</p><h1>Your dairy selection.</h1></header>
      <div className="cart-layout">
        <div className="cart-empty"><p>No items have been added in this session.</p></div>
        <aside><p>Order summary</p><div><span>Subtotal</span><strong>₹0</strong></div><button className="button button-dark">Proceed to checkout</button></aside>
      </div>
    </section>
  )
}
