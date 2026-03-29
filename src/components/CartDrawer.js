import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import CheckoutModal from './CheckoutModal';
import './CartDrawer.css';

export default function CartDrawer({ open, onClose }) {
  const { cartItems, removeFromCart, updateQuantity, total } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  if (!open) return null;

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>🛒 Seu Pedido</h2>
          <button className="cart-close" onClick={onClose}>✕</button>
        </div>

        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <span>🍇</span>
              <p>Seu carrinho está vazio!</p>
              <small>Adicione produtos para continuar</small>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.cartId} className="cart-item">
                <div className="ci-img-wrap">
                  <img src={item.imagem || 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=100&q=80'} alt={item.nome}
                    onError={e => e.target.src='https://images.unsplash.com/photo-1590301157890-4810ed352733?w=100&q=80'} />
                </div>
                <div className="ci-info">
                  <p className="ci-name">{item.nome}</p>
                  {item.detalhes && <p className="ci-details">{item.detalhes}</p>}
                  <p className="ci-price">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                </div>
                <div className="ci-qty">
                  <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)}>+</button>
                </div>
                <button className="ci-remove" onClick={() => removeFromCart(item.cartId)}>🗑</button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <span className="total-value">R$ {total.toFixed(2).replace('.', ',')}</span>
            </div>
            <button className="btn-primary" style={{width:'100%', justifyContent:'center', fontSize:'1rem', padding:'14px'}}
              onClick={() => setCheckoutOpen(true)}>
              ✅ Finalizar Pedido
            </button>
          </div>
        )}
      </div>

      {checkoutOpen && (
        <CheckoutModal
          onClose={() => setCheckoutOpen(false)}
          onDone={() => { setCheckoutOpen(false); onClose(); }}
        />
      )}
    </>
  );
}
