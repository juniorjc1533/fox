import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { tamanhosCopo } from '../data/products';
import './PersonalizarPage.css';

const JSON_URL = 'https://script.googleusercontent.com/macros/echo?user_content_key=AWDtjMWjaqE4s289g8aVcAClIa4sTm-ZjQYUb6vvUR3pWwFtbnpwOZqIxEiZVfaw-Jly-s0QlfTst4Cfx5Zb5kPyKLT7l7lwPuASKRZbUEHA-wnP20XEMV7Ai9AS_n6-gvSaMnVS3ESKbRM7jVtu_nEmGzqK0A5uXjHIXJBYYqLqnrRJqDO102qthvRUC6F-1s2TMdfkJSKBl2epQM3rqlc-JAxYUM2M_1h-Rx5N8tysT_T28ENkgc9rb799HpaMM34SenwUWfmizysZaI4vVwg8WfhqjbXQK4vCIsYSe_Ea&lib=MUVpFwt45fiG0Ty47LvsXqN3nTv1WIFbS';

const FALLBACK = {
  cremes: [{ nome: 'Creme de Cupuaçu', preco: 0, status: 'ativo' }],
  acompanhamentos: [{ nome: 'Granola', preco: 0, status: 'ativo' }],
  frutas: [{ nome: 'Banana', preco: 0, status: 'ativo' }],
  coberturas: [{ nome: 'Mel', preco: 0, status: 'ativo' }],
  adicionais: [{ nome: 'Chantilly', preco: 2, status: 'ativo' }],
};

// Normaliza item de complemento vindo do JSON
function normalizeComplemento(item) {
  return {
    nome: item.Nome_Complemento || item.nome || '',
    preco: Number(item.Valor_complemento ?? item.preco ?? 0),
    status: (item.Status_Complemento || item.status || 'ativo').toLowerCase(),
  };
}

// Recebe o objeto { pagina1: { nome, dados: [...] }, pagina2: {...} }
// Encontra a página de complementos e mapeia por Tipo_Complemento
function mapJsonToCategories(data) {
  if (!data || typeof data !== 'object') return null;

  // Encontra a página cujo "nome" seja "complementos" (pagina1)
  let complementosArray = null;
  for (const pageKey of Object.keys(data)) {
    const page = data[pageKey];
    if (page && page.nome && page.nome.toLowerCase().includes('complemento') && Array.isArray(page.dados)) {
      complementosArray = page.dados;
      break;
    }
  }
  // Fallback: se não achou por nome, tenta pagina1.dados
  if (!complementosArray && data.pagina1 && Array.isArray(data.pagina1.dados)) {
    complementosArray = data.pagina1.dados;
  }
  if (!complementosArray) return null;

  const typeMap = {
    cremes: ['creme'],
    acompanhamentos: ['acompanhamento'],
    frutas: ['fruta'],
    coberturas: ['cobertura'],
    adicionais: ['adicional'],
  };
  const result = { cremes: [], acompanhamentos: [], frutas: [], coberturas: [], adicionais: [] };
  complementosArray.forEach(item => {
    const tipo = (item.Tipo_Complemento || item.tipo || '').toLowerCase();
    for (const [cat, aliases] of Object.entries(typeMap)) {
      if (aliases.some(a => tipo.includes(a))) {
        result[cat].push(normalizeComplemento(item));
        break;
      }
    }
  });
  return result;
}

export default function PersonalizarPage({ back, initialTamanho }) {
  const { addToCart } = useCart();
  const [complementos, setComplementos] = useState(null);
  const [loading, setLoading] = useState(true);

  const [tamanhoIdx, setTamanhoIdx] = useState(initialTamanho || 0);
  const [cremesSel, setCremesSel] = useState([]);
  const [acompSel, setAcompSel] = useState([]);
  const [frutasSel, setFrutasSel] = useState([]);
  const [coberturaSel, setCoberturaSel] = useState([]);
  const [adicionaisSel, setAdicionaisSel] = useState([]);

  const tam = tamanhosCopo[tamanhoIdx];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(JSON_URL);
        const data = await res.json();
        const mapped = mapJsonToCategories(data);
        setComplementos(mapped || FALLBACK);
      } catch {
        setComplementos(FALLBACK);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    setCremesSel([]);
    setAcompSel([]);
    setFrutasSel([]);
    setCoberturaSel([]);
    setAdicionaisSel([]);
  }, [tamanhoIdx]);

  const active = (list) => (list || []).filter(i => !i.status || i.status === 'ativo');

  const toggle = (item, sel, setSel, max) => {
    if (sel.includes(item.nome)) {
      setSel(sel.filter(x => x !== item.nome));
    } else {
      if (max && sel.length >= max) return;
      setSel([...sel, item.nome]);
    }
  };

  const getExtras = () => {
    const allCats = [
      ...(complementos?.cremes || []),
      ...(complementos?.acompanhamentos || []),
      ...(complementos?.frutas || []),
      ...(complementos?.coberturas || []),
      ...(complementos?.adicionais || []),
    ];
    const allSel = [...cremesSel, ...acompSel, ...frutasSel, ...coberturaSel, ...adicionaisSel];
    let extras = 0;
    allSel.forEach(nome => {
      const found = allCats.find(i => i.nome === nome);
      if (found && found.preco > 0) extras += Number(found.preco);
    });
    return extras;
  };

  const precoTotal = tam.preco + getExtras();

  const handleAdd = () => {
    if (cremesSel.length === 0 && acompSel.length === 0) {
      alert('Adicione pelo menos um creme ou acompanhamento!');
      return;
    }
    const partes = [];
    if (cremesSel.length) partes.push(`Cremes: ${cremesSel.join(', ')}`);
    if (acompSel.length) partes.push(`Acomp: ${acompSel.join(', ')}`);
    if (frutasSel.length) partes.push(`Frutas: ${frutasSel.join(', ')}`);
    if (coberturaSel.length) partes.push(`Cobertura: ${coberturaSel.join(', ')}`);
    if (adicionaisSel.length) partes.push(`Adicionais: ${adicionaisSel.join(', ')}`);

    addToCart({
      cartId: `personalizado-${Date.now()}`,
      nome: `Açaí Personalizado ${tam.ml}ml`,
      price: precoTotal,
      imagem: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=100&q=80',
      detalhes: partes.join(' | '),
    });
    alert('✅ Açaí adicionado ao carrinho!');
    setCremesSel([]); setAcompSel([]); setFrutasSel([]); setCoberturaSel([]); setAdicionaisSel([]);
  };

  if (loading) return (
    <div className="pers-loading page-wrapper">
      <div className="container" style={{textAlign:'center',paddingTop:60}}>
        <div className="loading-spinner" />
        <p>Carregando complementos...</p>
      </div>
    </div>
  );

  const comp = complementos;

  return (
    <div className="pers page-wrapper">
      <div className="container">
        <div className="page-header">
          <button className="back-btn" onClick={back}>← Voltar</button>
          <div className="page-title-wrap">
            <span className="page-icon">✨</span>
            <h1 className="section-title" style={{margin:0}}>Personalizar Açaí</h1>
          </div>
          <p className="section-sub">Monte do seu jeito!</p>
        </div>

        <div className="pers-layout">
          <div className="pers-form">
            {/* TAMANHO */}
            <div className="pers-section">
              <h3>🥤 Tamanho do Copo</h3>
              <div className="size-grid">
                {tamanhosCopo.map((t, i) => (
                  <button
                    key={t.ml}
                    className={`size-btn${tamanhoIdx === i ? ' active' : ''}`}
                    onClick={() => setTamanhoIdx(i)}
                  >
                    <span className="size-ml">{t.ml}ml</span>
                    <span className="size-price">R$ {t.preco.toFixed(2).replace('.', ',')}</span>
                    <span className="size-limits">
                      {t.maxCremes} cremes • {t.maxAcomp} acomp. • {t.maxFrutas} frutas
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* CREMES */}
            <PickSection
              title="🍦 Cremes"
              items={active(comp.cremes)}
              selected={cremesSel}
              max={tam.maxCremes}
              onToggle={(item) => toggle(item, cremesSel, setCremesSel, tam.maxCremes)}
              label={`Escolha até ${tam.maxCremes}`}
            />

            {/* ACOMPANHAMENTOS */}
            <PickSection
              title="🥣 Acompanhamentos"
              items={active(comp.acompanhamentos)}
              selected={acompSel}
              max={tam.maxAcomp}
              onToggle={(item) => toggle(item, acompSel, setAcompSel, tam.maxAcomp)}
              label={`Escolha até ${tam.maxAcomp}`}
            />

            {/* FRUTAS */}
            <PickSection
              title="🍓 Frutas"
              items={active(comp.frutas)}
              selected={frutasSel}
              max={tam.maxFrutas}
              onToggle={(item) => toggle(item, frutasSel, setFrutasSel, tam.maxFrutas)}
              label={`Escolha até ${tam.maxFrutas}`}
            />

            {/* COBERTURA */}
            <PickSection
              title="🍯 Cobertura"
              items={active(comp.coberturas)}
              selected={coberturaSel}
              max={tam.maxCobertura}
              onToggle={(item) => toggle(item, coberturaSel, setCoberturaSel, tam.maxCobertura)}
              label={`Escolha até ${tam.maxCobertura}`}
            />

            {/* ADICIONAIS */}
            <PickSection
              title="⭐ Adicionais"
              items={active(comp.adicionais)}
              selected={adicionaisSel}
              max={null}
              onToggle={(item) => toggle(item, adicionaisSel, setAdicionaisSel, null)}
              label="Sem limite"
            />
          </div>

          {/* STICKY SUMMARY */}
          <div className="pers-summary">
            <div className="summary-card">
              <h3>📋 Resumo do Pedido</h3>
              <div className="summary-item"><strong>Tamanho:</strong> {tam.ml}ml</div>
              {cremesSel.length > 0 && <div className="summary-item"><strong>Cremes:</strong> {cremesSel.join(', ')}</div>}
              {acompSel.length > 0 && <div className="summary-item"><strong>Acomp.:</strong> {acompSel.join(', ')}</div>}
              {frutasSel.length > 0 && <div className="summary-item"><strong>Frutas:</strong> {frutasSel.join(', ')}</div>}
              {coberturaSel.length > 0 && <div className="summary-item"><strong>Cobertura:</strong> {coberturaSel.join(', ')}</div>}
              {adicionaisSel.length > 0 && <div className="summary-item"><strong>Adicionais:</strong> {adicionaisSel.join(', ')}</div>}

              <div className="summary-price-row">
                <span>Copo {tam.ml}ml</span>
                <span>R$ {tam.preco.toFixed(2).replace('.', ',')}</span>
              </div>
              {getExtras() > 0 && (
                <div className="summary-price-row">
                  <span>Adicionais</span>
                  <span>+ R$ {getExtras().toFixed(2).replace('.', ',')}</span>
                </div>
              )}
              <div className="summary-total">
                <span>Total</span>
                <span>R$ {precoTotal.toFixed(2).replace('.', ',')}</span>
              </div>
              <button className="btn-primary" style={{width:'100%',justifyContent:'center'}} onClick={handleAdd}>
                🛒 Adicionar ao Carrinho
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PickSection({ title, items, selected, max, onToggle, label }) {
  return (
    <div className="pers-section">
      <div className="pers-sec-header">
        <h3>{title}</h3>
        <span className="pers-limit">{label} {max ? `(${selected.length}/${max})` : `(${selected.length})`}</span>
      </div>
      <div className="pick-grid">
        {items.map(item => {
          const isSel = selected.includes(item.nome);
          const isDisabled = !isSel && max && selected.length >= max;
          return (
            <button
              key={item.nome}
              className={`pick-item${isSel ? ' active' : ''}${isDisabled ? ' disabled' : ''}`}
              onClick={() => !isDisabled && onToggle(item)}
            >
              <span className="pick-name">{item.nome}</span>
              {item.preco > 0 && <span className="pick-price">+R$ {Number(item.preco).toFixed(2).replace('.', ',')}</span>}
              {isSel && <span className="pick-check">✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
