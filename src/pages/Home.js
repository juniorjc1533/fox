import React from 'react';
import './Home.css';

const CATEGORIES = [
  { id: 'copos', icon: '🥤', label: 'Copos Especiais' },
  { id: 'combos', icon: '🎁', label: 'Combos Especiais' },
  { id: 'personalizar', icon: '✨', label: 'Personalizar Açaí' },
  { id: 'salgados', icon: '🥟', label: 'Salgados' },
  { id: 'bolos', icon: '🎂', label: 'Bolos' },
  { id: 'bebidas', icon: '🧃', label: 'Bebidas' },
];

export default function Home({ setPage }) {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content container">
          <div className="hero-tag">Localizado em Macau, RN</div>
          <h1 className="hero-title">
            O MELHOR<br />
            <span className="hero-accent">AÇAÍ</span><br />
            DA MADRUGA
          </h1>
          <p className="hero-desc">
            Açaí <strong>FOX</strong> feito com amor, ingredientes frescos e muito sabor.<br />
            Monte do seu jeito ou escolha nossos especiais!
          </p>
          <div className="hero-actions">
            <button className="btn-primary hero-btn" onClick={() => document.getElementById('cardapio').scrollIntoView({ behavior: 'smooth' })}>
              📋 Ver Cardápio
            </button>
            <button className="btn-outline" onClick={() => setPage('personalizar')}>
              ✨ Montar Meu Açaí
            </button>
          </div>
          {/* <div className="hero-stats">
            <div className="stat"><strong>4</strong><span>Tamanhos</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>100%</strong><span>Natural</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>⚡</strong><span>Entrega Rápida</span></div>
          </div> */}
        </div>
        <div className="hero-visual">
          <div className="hero-circle c1" />
          <div className="hero-circle c2" />
          <div className="hero-emoji">🍇</div>
        </div>
      </section>

      {/* CATEGORY NAV */}
      <section className="categories-section" id="cardapio">
        <div className="container">
          <p className="section-tag">NOSSO CARDÁPIO</p>
          <h2 className="section-title">O QUE VOCÊ QUER?</h2>
          <p className="section-sub">Escolha uma categoria para explorar</p>
          <div className="categories-grid">
            {CATEGORIES.map((c, i) => (
              <button
                key={c.id}
                className="category-card"
                style={{ animationDelay: `${i * 0.07}s` }}
                onClick={() => setPage(c.id)}
              >
                <span className="cat-icon">{c.icon}</span>
                <span className="cat-label">{c.label}</span>
                <span className="cat-arrow">→</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
