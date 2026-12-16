import { ArrowLeft, Minus, Plus } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import { products } from '../data/catalog'

export function ProductPage() {
  const { id } = useParams()
  const product = products.find((item) => item.id === id) ?? products[0]
  const [quantity, setQuantity] = useState(1)
  return (
    <section className="product-detail">
      <Link className="back-link" to="/shop"><ArrowLeft size={16} /> Back to shop</Link>
      <div className="detail-image"><img src={product.image} alt={product.name} /></div>
      <div className="detail-copy">
        <p className="eyebrow">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="detail-description">Prepared in small runs and packed only after its batch passes the recorded quality release.</p>
        <div className="detail-meta"><span>Pack size<strong>{product.size}</strong></span><span>Batch<strong>Traceable</strong></span></div>
        <div className="purchase-row">
          <div className="quantity-control">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button>
          </div>
          <button className="button button-dark">Add to basket · ₹{product.price * quantity}</button>
        </div>
      </div>
    </section>
  )
}
