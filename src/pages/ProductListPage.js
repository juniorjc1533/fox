import React from 'react';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import './ProductListPage.css';

export default function ProductListPage({ title, icon, products, back }) {
  const { addToCart } = useCart();

  const handleAdd = (product) => {
    addToCart({
      cartId: `${product.id}-${Date.now()}`,
      nome: product.nome,
      price: product.preco,
      imagem: product.imagem,
      detalhes: product.tamanho,
    });
  };

  return (
    <div className="plp page-wrapper">
      <div className="container">
        <div className="page-header">
          <button className="back-btn" onClick={back}>← Voltar</button>
          <div className="page-title-wrap">
            <span className="page-icon">{icon}</span>
            <h1 className="section-title" style={{margin:0}}>{title}</h1>
          </div>
          <p className="section-sub">Escolha seu favorito e adicione ao carrinho</p>
        </div>
        <div className="products-grid">
          {products.map((p, i) => (
            <div key={p.id} style={{ animationDelay: `${i * 0.08}s` }}>
              <ProductCard product={p} onAdd={handleAdd} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
