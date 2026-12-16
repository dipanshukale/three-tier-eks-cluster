import { useState } from 'react'
import { CheckCircle2, Circle } from 'lucide-react'

const stages = [
  ['Milk collection', '08:12', '18,420 L', 'Route DF-07'],
  ['Quality testing', '08:48', 'Released', '4 checks'],
  ['Pasteurization', '10:05', '72°C / 15 sec', 'Line 02'],
  ['Coagulation', '10:42', 'pH 5.3', 'Vat C'],
  ['Whey separation', '11:18', '820 L', 'Separator 01'],
  ['Pressing', '12:02', '90 min', 'Press A'],
  ['Cutting', '13:24', '240 g', 'Portion 04'],
  ['Packaging', '14:10', '1,200 packs', 'Line P-02'],
  ['Quality approval', '14:36', 'Approved', 'QC review'],
  ['Inventory', '15:05', 'Available', 'WH-COLD-03'],
]

export function JourneyPage() {
  const [active, setActive] = useState(0)
  return (
    <section className="journey-page">
      <header className="journey-header">
        <p className="eyebrow">Manufacturing journey</p>
        <h1>Milk to paneer,<br /><em>step by recorded step.</em></h1>
        <p>Illustrative process view. Select a stage to inspect its workflow.</p>
      </header>
      <div className="journey-layout">
        <div className="stage-timeline">
          {stages.map((stage, index) => (
            <button className={active === index ? 'active' : ''} onClick={() => setActive(index)} key={stage[0]}>
              {index < active ? <CheckCircle2 size={18} /> : <Circle size={18} />}
              <span><small>{String(index + 1).padStart(2, '0')}</small>{stage[0]}</span>
            </button>
          ))}
        </div>
        <div className="stage-detail">
          <div className="stage-visual"><span>DF-PN-DEMO</span><div className="process-orb" /><strong>{stages[active][0]}</strong></div>
          <div className="stage-record">
            <p className="eyebrow">Stage record</p>
            <h2>{stages[active][0]}</h2>
            <dl>
              <div><dt>Batch</dt><dd>DF-PN-DEMO</dd></div>
              <div><dt>Timestamp</dt><dd>{stages[active][1]}</dd></div>
              <div><dt>Parameter</dt><dd>{stages[active][2]}</dd></div>
              <div><dt>Context</dt><dd>{stages[active][3]}</dd></div>
            </dl>
            <span className="demo-label">Demonstration record</span>
          </div>
        </div>
      </div>
    </section>
  )
}
