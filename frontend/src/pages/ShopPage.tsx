import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, ShoppingBag } from 'lucide-react'
import { products } from '../data/catalog'

export function ShopPage() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [cartCount, setCartCount] = useState(0)
  const [liveProducts, setLiveProducts] = useState<any[]>([])
  useEffect(() => {
    const baseUrl = import.meta.env.VITE_API_URL ?? '/api/v1'
    fetch(`${baseUrl}/catalog/products`)
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((body) => {
        if (Array.isArray(body.data) && body.data.length) {
          setLiveProducts(body.data.map((product: any) => ({
            id: product.id,
            name: product.name,
            category: product.category,
            description: product.description,
            price: product.price,
            size: `${product.weightOrVolume?.value ?? ''} ${product.weightOrVolume?.unit ?? ''}`.trim(),
            image: product.images?.[0] ?? '/favicon.svg',
          })))
        }
      })
      .catch(() => undefined)
  }, [])
  const catalog = liveProducts.length ? liveProducts : products
  const categories = ['All', ...Array.from(new Set(catalog.map((product) => product.category)))]
  const filtered = catalog.filter((product) =>
    (category === 'All' || product.category === category) &&
    product.name.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <section className="shop-page">
      <div className="shop-header">
        <div>
          <p className="eyebrow">The dairy shelf</p>
          <h1>Fresh, made with care.</h1>
        </div>
        <div className="cart-summary"><ShoppingBag size={18} /><span>{cartCount} items</span></div>
      </div>
      <div className="shop-toolbar">
        <label className="search-box">
          <Search size={17} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the dairy shelf" />
        </label>
        <div className="category-tabs">
          {categories.map((item) => (
            <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>
          ))}
        </div>
      </div>
      <div className="product-grid">
        {filtered.map((product) => (
          <article className="product-card" key={product.id}>
            <Link className="product-image" to={`/product/${product.id}`}>
              {product.badge && <span className="product-badge">{product.badge}</span>}
              <img src={product.image} alt={product.name} loading="lazy" />
            </Link>
            <div className="product-info">
              <p>{product.category}</p>
              <h2>{product.name}</h2>
              <div className="product-bottom">
                <div><strong>₹{product.price}</strong><span>{product.size}</span></div>
                <button className="quick-add" onClick={() => setCartCount(cartCount + 1)} aria-label={`Add ${product.name} to cart`}>
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <div className="empty-state">No dairy matches that search.</div>}
    </section>
  )
}
