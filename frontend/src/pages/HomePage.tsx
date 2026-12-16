import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, Leaf, Microscope, PackageCheck, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'

const scenes = [
  {
    number: '01',
    eyebrow: 'The origin',
    title: 'Before sunrise, the day begins.',
    text: 'Milk is collected in the cool morning air, from known farms and identified routes.',
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1600&q=88',
  },
  {
    number: '02',
    eyebrow: 'Collection',
    title: 'Every collection has a context.',
    text: 'Farmer, route, volume, temperature and collection time become the first link in the batch record.',
    image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=1600&q=88',
  },
  {
    number: '03',
    eyebrow: 'Quality laboratory',
    title: 'Proof comes before processing.',
    text: 'Fat, SNF, temperature and sensory checks determine whether each lot is released.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=88',
  },
  {
    number: '04',
    eyebrow: 'Manufacturing',
    title: 'A controlled transformation.',
    text: 'Validated recipes, calibrated equipment and recorded parameters turn milk into finished dairy.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=88',
  },
  {
    number: '05',
    eyebrow: 'Packaging',
    title: 'Identity stays on the line.',
    text: 'Each pack carries a batch identity, production record and unbroken quality approval.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=88',
  },
  {
    number: '06',
    eyebrow: 'From farm to family',
    title: 'Traceable to the very last litre.',
    text: 'Orders, delivery and customer access share the same record—one connected view.',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1600&q=88',
  },
]

export function HomePage() {
  const storyRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const sections = storyRef.current?.querySelectorAll('[data-story]')
      if (!sections) return
      let nearest = 0
      let distance = Number.POSITIVE_INFINITY
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect()
        const d = Math.abs(rect.top - window.innerHeight * 0.35)
        if (d < distance) {
          distance = d
          nearest = index
        }
      })
      setActive(nearest)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <section className="hero">
        <div className="hero-field" />
        <div className="hero-copy">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">
            Dairy manufacturing, precisely connected
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
            From the first litre to the final promise.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.18 }} className="hero-lede">
            A single operating layer for milk collection, quality, production, inventory and traceable delivery.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="hero-actions">
            <Link className="button button-dark" to="/journey">Explore the journey <ArrowRight size={17} /></Link>
            <Link className="text-link" to="/trace">Trace a batch <ArrowDown size={16} /></Link>
          </motion.div>
        </div>
        <div className="hero-data">
          <div><span>Connected journey</span><strong>Farm → family</strong></div>
          <div><span>Approval status</span><strong><i /> Quality visible</strong></div>
        </div>
      </section>

      <section className="intro-band">
        <p className="eyebrow">The DairyFlow standard</p>
        <h2>Good dairy is not only made. It is <em>accounted for.</em></h2>
        <div className="intro-facts">
          <div><Leaf /><strong>Known origins</strong><span>Every supplier and collection route connected.</span></div>
          <div><Microscope /><strong>Measured quality</strong><span>Release decisions backed by recorded checks.</span></div>
          <div><PackageCheck /><strong>Batch identity</strong><span>Production and inventory follow one code.</span></div>
          <div><ShieldCheck /><strong>Customer clarity</strong><span>Traceability that reaches the delivery point.</span></div>
        </div>
      </section>

      <section className="story" ref={storyRef}>
        <div className="story-progress" aria-label={`Journey scene ${active + 1} of ${scenes.length}`}>
          {scenes.map((scene, index) => (
            <span key={scene.number} className={index === active ? 'active' : ''} />
          ))}
        </div>
        {scenes.map((scene, index) => (
          <article className="story-scene" data-story="" key={scene.number}>
            <div className="story-image" style={{ backgroundImage: `url(${scene.image})` }} />
            <div className="story-veil" />
            <div className="story-copy">
              <p className="scene-number">{scene.number} / 06</p>
              <p className="scene-eyebrow">{scene.eyebrow}</p>
              <h2>{scene.title}</h2>
              <p>{scene.text}</p>
              {index === 5 && (
                <Link className="button button-light" to="/shop">Discover fresh dairy <ArrowRight size={17} /></Link>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="platform-section">
        <div>
          <p className="eyebrow">One connected platform</p>
          <h2>Operations with a view of the whole journey.</h2>
        </div>
        <div className="platform-panel">
          <div className="platform-sidebar">
            <span className="panel-brand">DF</span>
            {['Overview', 'Collections', 'Quality', 'Production', 'Inventory', 'Orders'].map((item, index) => (
              <span className={index === 0 ? 'selected' : ''} key={item}>{item}</span>
            ))}
          </div>
          <div className="panel-content">
            <div className="panel-heading"><div><small>Operational overview</small><h3>Tuesday, 08:30</h3></div><span className="status-pill"><i /> Systems normal</span></div>
            <div className="metric-grid">
              <div><small>Milk collected</small><strong>18,420 L</strong><span>Demo data</span></div>
              <div><small>Active batches</small><strong>12</strong><span>Across 4 lines</span></div>
              <div><small>Quality approval</small><strong>96.8%</strong><span>Release rate</span></div>
            </div>
            <div className="chart-panel">
              <div className="chart-bars">
                {[58, 72, 48, 82, 68, 92, 74, 88, 64, 78, 96, 84].map((height, i) => (
                  <span key={i} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="chart-label"><span>04:00</span><span>08:00</span><span>12:00</span><span>16:00</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="closing-section">
        <p className="eyebrow">Freshness, with evidence</p>
        <h2>Know what arrived.<br />Know what changed.<br /><em>Know where it went.</em></h2>
        <Link className="button button-dark" to="/portal">Enter operations <ArrowRight size={17} /></Link>
      </section>
    </>
  )
}
