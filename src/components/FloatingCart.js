import React from 'react';
import { useCart } from '../context/CartContext';
import './FloatingCart.css';

export default function FloatingCart({ onClick }) {
  const { count, total } = useCart();
  if (count === 0) return null;
  return (
    <button className="floating-cart" onClick={onClick}>
      <span className="fc-icon">🛒</span>
      <span className="fc-info">
        <span className="fc-count">{count} {count === 1 ? 'item' : 'itens'}</span>
        <span className="fc-total">R$ {total.toFixed(2).replace('.', ',')}</span>
      </span>
      <span className="fc-badge">{count}</span>
    </button>
  );
}
