import React from 'react';
import './ProductCard.css';

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      <div className="product-img-wrap">
        <img src={product.imagem} alt={product.nome} className="product-img" onError={e => e.target.src='https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&q=80'} />
        {product.tamanho && <span className="product-size-badge">{product.tamanho}</span>}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.nome}</h3>
        <p className="product-desc">{product.descricao}</p>
        <div className="product-footer">
          <span className="product-price">R$ {product.preco.toFixed(2).replace('.', ',')}</span>
          <button className="btn-add" onClick={() => onAdd(product)}>
            <span>+</span> Adicionar
          </button>
        </div>
      </div>
    </div>
  );
}
