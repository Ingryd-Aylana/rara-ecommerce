// Header.tsx
import { ShoppingCart, Menu, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import logo from '/logo-rara.jpeg' // Vite serve da pasta public com leading slash

export default function Header() {
  const { cartCount, menuOpen, setMenuOpen } = useStore()
  const navigate = useNavigate()

  return (
    <header className="hdr">
      <div className="container hdr__wrap">
        <Link to="/" className="brand" aria-label="Rara - início">
          <img className="brand__img" src={logo} alt="Rara" />
          <span className="brand__txt">Rara</span>
        </Link>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} aria-label="Principal">
          <Link to="/" className="nav__link">Home</Link>
          <Link to="/categoria/feminino" className="nav__link">Feminino</Link>
          <Link to="/categoria/masculino" className="nav__link">Masculino</Link>
        </nav>

        <div className="hdr__actions">
          <button onClick={() => navigate('/carrinho')} className="iconbtn" aria-label="Carrinho">
            <ShoppingCart size={22} />
            {cartCount > 0 && <span className="badge" aria-live="polite">{cartCount}</span>}
          </button>
          <button className="iconbtn iconbtn--menu" onClick={() => setMenuOpen(v => !v)} aria-label="Menu">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navmob">
          <Link to="/" className="navmob__item" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/categoria/feminino" className="navmob__item" onClick={() => setMenuOpen(false)}>Feminino</Link>
          <Link to="/categoria/masculino" className="navmob__item" onClick={() => setMenuOpen(false)}>Masculino</Link>
        </div>
      )}
    </header>
  )
}
