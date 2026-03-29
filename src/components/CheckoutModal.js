import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './CheckoutModal.css';

const DELIVERY_FEES = { macau: 2, ilha1: 5, ilha2: 7 };
const CITY_LABELS = { macau: 'Macau', ilha1: 'Ilha I', ilha2: 'Ilha II' };

export default function CheckoutModal({ onClose, onDone }) {
  const { cartItems, total, clearCart } = useCart();
  const [form, setForm] = useState({
    nome: '', rua: '', cidade: 'macau',
    pagamento: 'dinheiro', tipo: 'entrega', troco: ''
  });

  const taxaEntrega = form.tipo === 'entrega' ? DELIVERY_FEES[form.cidade] : 0;
  const totalFinal = total + taxaEntrega;

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    if (!form.nome.trim() || (form.tipo === 'entrega' && !form.rua.trim())) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const lines = [];
    lines.push('🍇 *PEDIDO - AÇAÍ DA MADRUGA* 🍇');
    lines.push('━━━━━━━━━━━━━━━━━━━━━━━━');
    lines.push('');
    lines.push('📋 *ITENS DO PEDIDO:*');
    cartItems.forEach(item => {
      lines.push(`• ${item.nome} (x${item.quantity}) — R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}`);
      if (item.detalhes) lines.push(`  _${item.detalhes}_`);
    });
    lines.push('');
    lines.push(`💰 Subtotal: R$ ${total.toFixed(2).replace('.', ',')}`);
    if (form.tipo === 'entrega') {
      lines.push(`🚚 Taxa de entrega (${CITY_LABELS[form.cidade]}): R$ ${taxaEntrega.toFixed(2).replace('.', ',')}`);
    }
    lines.push(`✅ *TOTAL: R$ ${totalFinal.toFixed(2).replace('.', ',')}*`);
    lines.push('');
    lines.push('━━━━━━━━━━━━━━━━━━━━━━━━');
    lines.push('👤 *DADOS DO CLIENTE:*');
    lines.push(`Nome: ${form.nome}`);
    if (form.tipo === 'entrega') {
      lines.push(`Endereço: ${form.rua}`);
      lines.push(`Cidade: ${CITY_LABELS[form.cidade]}`);
    }
    lines.push(`Tipo: ${form.tipo === 'entrega' ? '🚚 Entrega' : '🏪 Retirada no local'}`);
    lines.push('');
    lines.push('💳 *PAGAMENTO:*');
    const pgLabels = { dinheiro: '💵 Dinheiro', pix: '📱 Pix', cartao: '💳 Cartão' };
    lines.push(pgLabels[form.pagamento] || form.pagamento);
    if (form.pagamento === 'dinheiro' && form.troco) lines.push(`Troco para: R$ ${form.troco}`);
    lines.push('');
    lines.push('━━━━━━━━━━━━━━━━━━━━━━━━');
    lines.push('_Pedido enviado pelo site_');

    const msg = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/5584996002433?text=${msg}`, '_blank');
    clearCart();
    onDone();
  };

  return (
    <>
      <div className="checkout-overlay" onClick={onClose} />
      <div className="checkout-modal">
        <div className="checkout-header">
          <h2>📦 Finalizar Pedido</h2>
          <button className="cart-close" onClick={onClose}>✕</button>
        </div>

        <div className="checkout-body">
          <div className="form-section">
            <h3>👤 Seus Dados</h3>
            <label>Nome completo *</label>
            <input name="nome" value={form.nome} onChange={handleChange} placeholder="Seu nome" />

            <label>Tipo de recebimento</label>
            <div className="radio-group">
              {['entrega', 'retirada'].map(t => (
                <label key={t} className={`radio-opt${form.tipo === t ? ' active' : ''}`}>
                  <input type="radio" name="tipo" value={t} checked={form.tipo === t} onChange={handleChange} />
                  {t === 'entrega' ? '🚚 Entrega' : '🏪 Retirada'}
                </label>
              ))}
            </div>

            {form.tipo === 'entrega' && (
              <>
                <label>Rua / Endereço completo *</label>
                <input name="rua" value={form.rua} onChange={handleChange} placeholder="Rua, número, bairro" />

                <label>Cidade</label>
                <select name="cidade" value={form.cidade} onChange={handleChange}>
                  <option value="macau">Macau — Taxa: R$ 2,00</option>
                  <option value="ilha1">Ilha I — Taxa: R$ 5,00</option>
                  <option value="ilha2">Ilha II — Taxa: R$ 7,00</option>
                </select>

                <div className="fee-box">
                  🚚 Taxa de entrega para {CITY_LABELS[form.cidade]}: <strong>R$ {taxaEntrega.toFixed(2).replace('.', ',')}</strong>
                </div>
              </>
            )}
          </div>

          <div className="form-section">
            <h3>💳 Pagamento</h3>
            <div className="radio-group">
              {[['dinheiro','💵 Dinheiro'],['pix','📱 Pix'],['cartao','💳 Cartão']].map(([val,lbl]) => (
                <label key={val} className={`radio-opt${form.pagamento === val ? ' active' : ''}`}>
                  <input type="radio" name="pagamento" value={val} checked={form.pagamento === val} onChange={handleChange} />
                  {lbl}
                </label>
              ))}
            </div>
            {form.pagamento === 'dinheiro' && (
              <>
                <label>Troco para quanto? (opcional)</label>
                <input name="troco" value={form.troco} onChange={handleChange} placeholder="Ex: 50,00" />
              </>
            )}
          </div>

          <div className="checkout-summary">
            <div className="cs-row"><span>Subtotal</span><span>R$ {total.toFixed(2).replace('.', ',')}</span></div>
            {form.tipo === 'entrega' && <div className="cs-row"><span>Taxa de entrega</span><span>R$ {taxaEntrega.toFixed(2).replace('.', ',')}</span></div>}
            <div className="cs-row total"><span>TOTAL</span><span>R$ {totalFinal.toFixed(2).replace('.', ',')}</span></div>
          </div>

          <button className="btn-whatsapp" onClick={handleSubmit}>
            <span>💬</span> Enviar Pedido pelo WhatsApp
          </button>
        </div>
      </div>
    </>
  );
}
