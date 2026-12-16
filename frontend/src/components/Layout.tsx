import { useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, ShoppingBag, X } from 'lucide-react'

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const token = localStorage.getItem('dairyflow_token')

  const closeMenu = () => setOpen(false)

  return (
    <div className="site-shell">
      <header className="topbar">
        <Link className="brand" to="/" aria-label="DairyFlow home" onClick={closeMenu}>
          <span className="brand-mark">DF</span>
          <span>DairyFlow</span>
        </Link>
        <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
          <NavLink to="/journey" onClick={closeMenu}>Our journey</NavLink>
          <NavLink to="/shop" onClick={closeMenu}>Shop dairy</NavLink>
          <NavLink to="/quality" onClick={closeMenu}>Quality</NavLink>
          <NavLink to="/trace" onClick={closeMenu}>Trace batch</NavLink>
        </nav>
        <div className="nav-actions">
          <Link className="icon-link" to="/cart" aria-label="Shopping cart">
            <ShoppingBag size={18} />
          </Link>
          {token
            ? <Link className="login-link" to="/portal">Operations</Link>
            : <Link className="login-link" to="/login">Sign in</Link>}
          <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      <main key={location.pathname}>{children}</main>
      <footer className="footer">
        <div>
          <Link className="brand brand-light" to="/"><span className="brand-mark">DF</span><span>DairyFlow</span></Link>
          <p>Measured at every step. Delivered with a story.</p>
        </div>
        <div className="footer-links">
          <Link to="/journey">Manufacturing</Link>
          <Link to="/shop">Products</Link>
          <Link to="/quality">Quality</Link>
          <Link to="/trace">Traceability</Link>
        </div>
        <div className="footer-meta">
          <span>Operations console</span>
          <Link to="/portal">Open portal</Link>
        </div>
      </footer>
    </div>
  )
}
