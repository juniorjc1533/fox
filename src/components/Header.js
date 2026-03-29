import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import './Header.css';
import logoamarela from '../assets/logo_amarela.png'


export default function Header({ page, setPage, setCartOpen }) {
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nav = [
    { id: 'home', label: 'Início' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'contato', label: 'Contato' },
  ];

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`}>
      <div className="header-inner container">
        <div className="logo" onClick={() => setPage('home')}>
          <span className="logo-icon"><img src={logoamarela}/></span>
          <span className="logo-text">FOX <span className="logo-accent">AÇAÍ</span></span>
        </div>

        <nav className={`nav${menuOpen ? ' open' : ''}`}>
          {nav.map(n => (
            <button
              key={n.id}
              className={`nav-link${page === n.id ? ' active' : ''}`}
              onClick={() => { setPage(n.id); setMenuOpen(false); }}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button className="cart-btn" onClick={() => setCartOpen(true)}>
            🛒
            {count > 0 && <span className="cart-badge">{count}</span>}
          </button>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
