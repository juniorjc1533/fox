import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { combos, tamanhosCopo } from '../data/products';
import './CombosPage.css';

const JSON_URL = 'https://script.googleusercontent.com/macros/echo?user_content_key=AWDtjMWjaqE4s289g8aVcAClIa4sTm-ZjQYUb6vvUR3pWwFtbnpwOZqIxEiZVfaw-Jly-s0QlfTst4Cfx5Zb5kPyKLT7l7lwPuASKRZbUEHA-wnP20XEMV7Ai9AS_n6-gvSaMnVS3ESKbRM7jVtu_nEmGzqK0A5uXjHIXJBYYqLqnrRJqDO102qthvRUC6F-1s2TMdfkJSKBl2epQM3rqlc-JAxYUM2M_1h-Rx5N8tysT_T28ENkgc9rb799HpaMM34SenwUWfmizysZaI4vVwg8WfhqjbXQK4vCIsYSe_Ea&lib=MUVpFwt45fiG0Ty47LvsXqN3nTv1WIFbS';

const FALLBACK = {
  comp: {
    cremes: [{ nome: 'Creme de Cupuaçu', preco: 0, status: 'ativo' }],
    acompanhamentos: [{ nome: 'Granola', preco: 0, status: 'ativo' }],
    frutas: [{ nome: 'Banana', preco: 0, status: 'ativo' }],
    coberturas: [{ nome: 'Mel', preco: 0, status: 'ativo' }],
    adicionais: [{ nome: 'Chantilly', preco: 2, status: 'ativo' }],
  },
  salgados: [
    { id: 's1', nome: 'Coxinha de Frango', preco: 5, status: 'ativo' },
    { id: 's2', nome: 'Empada de Queijo', preco: 5, status: 'ativo' },
  ],
};

function normalizeComplemento(item) {
  return {
    nome: item.Nome_Complemento || item.nome || '',
    preco: Number(item.Valor_complemento ?? item.preco ?? 0),
    status: (item.Status_Complemento || item.status || 'ativo').toLowerCase(),
  };
}

function normalizeSalgado(item, idx) {
  return {
    id: item.Id_Salgados || `s${idx}`,
    nome: item.Nome_Salgado || item.nome || '',
    preco: Number(item.Valor_Salgado ?? item.preco ?? 0),
    imagem: item.Url_Salgado || item.imagem || 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
    status: (item.Status || item.status || 'ativo').toLowerCase(),
  };
}

// Extrai complementos e salgados do formato { pagina1: { nome, dados }, pagina2: { nome, dados } }
function mapJson(data) {
  if (!data || typeof data !== 'object') return null;

  let complementosArray = null;
  let salgadosArray = null;

  for (const pageKey of Object.keys(data)) {
    const page = data[pageKey];
    if (!page || !Array.isArray(page.dados)) continue;
    const nome = (page.nome || '').toLowerCase();
    if (nome.includes('complemento')) complementosArray = page.dados;
    else if (nome.includes('salgado')) salgadosArray = page.dados;
  }

  // Fallbacks por posição
  if (!complementosArray && data.pagina1?.dados) complementosArray = data.pagina1.dados;
  if (!salgadosArray && data.pagina2?.dados) salgadosArray = data.pagina2.dados;

  if (!complementosArray && !salgadosArray) return null;

  // Mapeia complementos por Tipo_Complemento
  const typeMap = {
    cremes: ['creme'],
    acompanhamentos: ['acompanhamento'],
    frutas: ['fruta'],
    coberturas: ['cobertura'],
    adicionais: ['adicional'],
  };
  const comp = { cremes: [], acompanhamentos: [], frutas: [], coberturas: [], adicionais: [] };
  (complementosArray || []).forEach(item => {
    const tipo = (item.Tipo_Complemento || '').toLowerCase();
    for (const [cat, aliases] of Object.entries(typeMap)) {
      if (aliases.some(a => tipo.includes(a))) { comp[cat].push(normalizeComplemento(item)); break; }
    }
  });

  // Mapeia salgados
  const salgados = (salgadosArray || []).map((item, i) => normalizeSalgado(item, i));

  return { comp, salgados };
}

const active = (list) => (list || []).filter(i => !i.status || i.status === 'ativo');

function emptySlot() {
  return { tamanhoIdx: 0, cremes: [], acompanhamentos: [], frutas: [], cobertura: [], adicionais: [] };
}

function CupConfigurator({ idx, slot, onChange, comp }) {
  const tam = tamanhosCopo[slot.tamanhoIdx];

  const toggle = (field, item, max) => {
    const cur = slot[field];
    let next;
    if (cur.includes(item.nome)) {
      next = cur.filter(x => x !== item.nome);
    } else {
      if (max && cur.length >= max) return;
      next = [...cur, item.nome];
    }
    onChange(field, next);
  };

  const getExtras = () => {
    const all = [
      ...(comp?.cremes || []), ...(comp?.acompanhamentos || []),
      ...(comp?.frutas || []), ...(comp?.coberturas || []), ...(comp?.adicionais || []),
    ];
    const sel = [...slot.cremes, ...slot.acompanhamentos, ...slot.frutas, ...slot.cobertura, ...slot.adicionais];
    return sel.reduce((acc, nome) => {
      const f = all.find(i => i.nome === nome);
      return acc + (f && f.preco > 0 ? Number(f.preco) : 0);
    }, 0);
  };

  return (
    <div className="cup-config">
      <div className="cup-config-header">
        <span>🥤 Copo {idx + 1}</span>
        <span className="cup-price">R$ {(tamanhosCopo[slot.tamanhoIdx].preco + getExtras()).toFixed(2).replace('.', ',')}</span>
      </div>

      <div className="cfg-section">
        <label>Tamanho</label>
        <div className="size-row">
          {tamanhosCopo.map((t, i) => (
            <button key={t.ml} className={`size-chip${slot.tamanhoIdx === i ? ' active' : ''}`}
              onClick={() => { onChange('tamanhoIdx', i); onChange('cremes',[]); onChange('acompanhamentos',[]); onChange('frutas',[]); onChange('cobertura',[]); onChange('adicionais',[]); }}>
              {t.ml}ml<br /><small>R${t.preco}</small>
            </button>
          ))}
        </div>
      </div>

      <MiniPick label={`Cremes (até ${tam.maxCremes})`} items={active(comp?.cremes)} sel={slot.cremes} max={tam.maxCremes} onToggle={(i) => toggle('cremes', i, tam.maxCremes)} />
      <MiniPick label={`Acompanhamentos (até ${tam.maxAcomp})`} items={active(comp?.acompanhamentos)} sel={slot.acompanhamentos} max={tam.maxAcomp} onToggle={(i) => toggle('acompanhamentos', i, tam.maxAcomp)} />
      <MiniPick label={`Frutas (até ${tam.maxFrutas})`} items={active(comp?.frutas)} sel={slot.frutas} max={tam.maxFrutas} onToggle={(i) => toggle('frutas', i, tam.maxFrutas)} />
      <MiniPick label={`Cobertura (até ${tam.maxCobertura})`} items={active(comp?.coberturas)} sel={slot.cobertura} max={tam.maxCobertura} onToggle={(i) => toggle('cobertura', i, tam.maxCobertura)} />
      <MiniPick label="Adicionais (à vontade)" items={active(comp?.adicionais)} sel={slot.adicionais} max={null} onToggle={(i) => toggle('adicionais', i, null)} />
    </div>
  );
}

function MiniPick({ label, items, sel, max, onToggle }) {
  return (
    <div className="cfg-section">
      <label>{label} <small>({sel.length}{max ? `/${max}` : ''})</small></label>
      <div className="mini-grid">
        {items.map(item => {
          const isSel = sel.includes(item.nome);
          const isOff = !isSel && max && sel.length >= max;
          return (
            <button key={item.nome} className={`mini-chip${isSel ? ' active' : ''}${isOff ? ' off' : ''}`}
              onClick={() => !isOff && onToggle(item)}>
              {item.nome}
              {item.preco > 0 && <span> +{Number(item.preco).toFixed(0)}</span>}
              {isSel && ' ✓'}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function CombosPage({ back }) {
  const { addToCart } = useCart();
  const [jsonData, setJsonData] = useState(null); // { comp, salgados }
  const [loading, setLoading] = useState(true);
  const [selectedCombo, setSelectedCombo] = useState(null);
  const [cups, setCups] = useState([]);
  const [salgadosSel, setSalgadosSel] = useState([]);

  useEffect(() => {
    fetch(JSON_URL).then(r => r.json()).then(d => {
      setJsonData(mapJson(d) || FALLBACK);
    }).catch(() => setJsonData(FALLBACK)).finally(() => setLoading(false));
  }, []);

  const comp = jsonData?.comp || FALLBACK.comp;
  const salgadosJson = active(jsonData?.salgados || FALLBACK.salgados);

  const selectCombo = (combo) => {
    setSelectedCombo(combo);
    setCups(Array.from({ length: combo.copos }, emptySlot));
    const defaultSalgado = salgadosJson[0]?.nome || '';
    setSalgadosSel(Array.from({ length: combo.salgados }, () => defaultSalgado));
  };

  const updateCup = (cupIdx, field, value) => {
    setCups(prev => prev.map((c, i) => i === cupIdx ? { ...c, [field]: value } : c));
  };

  const updateSalgado = (idx, nome) => {
    setSalgadosSel(prev => prev.map((s, i) => i === idx ? nome : s));
  };

  const calcTotal = () => {
    if (!selectedCombo) return 0;
    const cupsTotal = cups.reduce((acc, slot) => {
      const tam = tamanhosCopo[slot.tamanhoIdx];
      const all = [
        ...(comp?.cremes || []), ...(comp?.acompanhamentos || []),
        ...(comp?.frutas || []), ...(comp?.coberturas || []), ...(comp?.adicionais || []),
      ];
      const sel = [...slot.cremes, ...slot.acompanhamentos, ...slot.frutas, ...slot.cobertura, ...slot.adicionais];
      const extras = sel.reduce((a, nome) => {
        const f = all.find(i => i.nome === nome);
        return a + (f && f.preco > 0 ? Number(f.preco) : 0);
      }, 0);
      return acc + tam.preco + extras;
    }, 0);
    const salgadosTotal = salgadosSel.reduce((acc, nome) => {
      const s = salgadosJson.find(s => s.nome === nome);
      return acc + (s ? s.preco : 0);
    }, 0);
    return cupsTotal + salgadosTotal - (selectedCombo.desconto || 0);
  };

  const handleAdd = () => {
    const cupsDesc = cups.map((slot, i) => {
      const t = tamanhosCopo[slot.tamanhoIdx];
      const partes = [`Copo ${i + 1}: ${t.ml}ml`];
      if (slot.cremes.length) partes.push(`Cremes: ${slot.cremes.join(', ')}`);
      if (slot.acompanhamentos.length) partes.push(`Acomp: ${slot.acompanhamentos.join(', ')}`);
      if (slot.frutas.length) partes.push(`Frutas: ${slot.frutas.join(', ')}`);
      if (slot.cobertura.length) partes.push(`Cobertura: ${slot.cobertura.join(', ')}`);
      if (slot.adicionais.length) partes.push(`Adicionais: ${slot.adicionais.join(', ')}`);
      return partes.join(' | ');
    });
    const salgDesc = salgadosSel.map((s, i) => `Salgado ${i + 1}: ${s}`).join(' | ');
    const detalhes = [...cupsDesc, salgDesc].join(' || ');

    addToCart({
      cartId: `combo-${Date.now()}`,
      nome: selectedCombo.nome,
      price: Math.max(0, calcTotal()),
      imagem: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=100&q=80',
      detalhes,
    });
    alert('✅ Combo adicionado ao carrinho!');
    setSelectedCombo(null);
  };

  if (loading) return (
    <div className="page-wrapper" style={{paddingTop:120,textAlign:'center'}}>
      <div className="loading-spinner" style={{margin:'0 auto 16px'}} />
      <p style={{color:'var(--text-muted)'}}>Carregando...</p>
    </div>
  );

  return (
    <div className="combos-page page-wrapper">
      <div className="container">
        <div className="page-header">
          <button className="back-btn" onClick={back}>← Voltar</button>
          <div className="page-title-wrap">
            <span className="page-icon">🎁</span>
            <h1 className="section-title" style={{margin:0}}>Combos Especiais</h1>
          </div>
          <p className="section-sub">Mais açaí por menos! Monte cada copo do seu jeito.</p>
        </div>

        {!selectedCombo ? (
          <div className="combos-grid">
            {combos.map((c) => (
              <div key={c.id} className="combo-card">
                <div className="combo-badge">🔥 Oferta</div>
                <h2 className="combo-name">{c.nome}</h2>
                <p className="combo-desc">{c.descricao}</p>
                <div className="combo-meta">
                  <span>🥤 {c.copos} {c.copos === 1 ? 'copo' : 'copos'}</span>
                  <span>🥟 {c.salgados} {c.salgados === 1 ? 'salgado' : 'salgados'}</span>
                  {c.desconto > 0 && <span className="combo-discount">💰 -{c.desconto} reais</span>}
                </div>
                <button className="btn-primary" style={{marginTop:16, width:'100%', justifyContent:'center'}}
                  onClick={() => selectCombo(c)}>
                  ✨ Montar Esse Combo
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="combo-builder">
            <div className="builder-header">
              <h2>{selectedCombo.nome}</h2>
              <button className="back-btn" onClick={() => setSelectedCombo(null)}>← Trocar combo</button>
            </div>

            <div className="builder-body">
              <div className="cups-list">
                <h3>🥤 Configure seus Copos</h3>
                {cups.map((slot, i) => (
                  <CupConfigurator key={i} idx={i} slot={slot} comp={comp}
                    onChange={(field, val) => updateCup(i, field, val)} />
                ))}

                <h3 style={{marginTop:24}}>🥟 Escolha seus Salgados</h3>
                {salgadosJson.length === 0 ? (
                  <p style={{color:'var(--text-muted)', fontSize:'0.9rem'}}>Nenhum salgado disponível no momento.</p>
                ) : salgadosSel.map((sel, i) => (
                  <div key={i} className="salgado-picker">
                    <label>Salgado {i + 1}</label>
                    <select value={sel} onChange={e => updateSalgado(i, e.target.value)}>
                      {salgadosJson.map(s => (
                        <option key={s.id} value={s.nome}>{s.nome} — R$ {Number(s.preco).toFixed(2).replace('.', ',')}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <div className="combo-summary-card">
                <h3>📋 Resumo</h3>
                <div className="summary-item"><strong>{selectedCombo.nome}</strong></div>
                {cups.map((slot, i) => (
                  <div key={i} className="summary-item">
                    <strong>Copo {i + 1}:</strong> {tamanhosCopo[slot.tamanhoIdx].ml}ml
                    {[...slot.cremes, ...slot.acompanhamentos, ...slot.frutas, ...slot.cobertura, ...slot.adicionais].length > 0 &&
                      ` • ${[...slot.cremes, ...slot.acompanhamentos, ...slot.frutas, ...slot.cobertura, ...slot.adicionais].join(', ')}`}
                  </div>
                ))}
                {salgadosSel.map((s, i) => (
                  <div key={i} className="summary-item"><strong>Salgado {i + 1}:</strong> {s}</div>
                ))}
                {selectedCombo.desconto > 0 && (
                  <div className="summary-discount">🎉 Desconto: -R$ {selectedCombo.desconto.toFixed(2).replace('.', ',')}</div>
                )}
                <div className="summary-total">
                  <span>Total</span>
                  <span>R$ {Math.max(0, calcTotal()).toFixed(2).replace('.', ',')}</span>
                </div>
                <button className="btn-primary" style={{width:'100%', justifyContent:'center'}} onClick={handleAdd}>
                  🛒 Adicionar ao Carrinho
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
