import React, { useState, useEffect } from 'react';
import './index.css';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import CartDrawer from './components/CartDrawer';
import FloatingCart from './components/FloatingCart';
import Home from './pages/Home';
import ProductListPage from './pages/ProductListPage';
import PersonalizarPage from './pages/PersonalizarPage';
import CombosPage from './pages/CombosPage';
import { SobrePage, ContatoPage } from './pages/StaticPages';
import { coposEspeciais, bolos, bebidas } from './data/products';

const JSON_URL = 'https://script.googleusercontent.com/macros/echo?user_content_key=AWDtjMWjaqE4s289g8aVcAClIa4sTm-ZjQYUb6vvUR3pWwFtbnpwOZqIxEiZVfaw-Jly-s0QlfTst4Cfx5Zb5kPyKLT7l7lwPuASKRZbUEHA-wnP20XEMV7Ai9AS_n6-gvSaMnVS3ESKbRM7jVtu_nEmGzqK0A5uXjHIXJBYYqLqnrRJqDO102qthvRUC6F-1s2TMdfkJSKBl2epQM3rqlc-JAxYUM2M_1h-Rx5N8tysT_T28ENkgc9rb799HpaMM34SenwUWfmizysZaI4vVwg8WfhqjbXQK4vCIsYSe_Ea&lib=MUVpFwt45fiG0Ty47LvsXqN3nTv1WIFbS';

const FALLBACK_SALGADOS = [
  { id: 's1', nome: 'Coxinha de Frango', preco: 5, imagem: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80', tamanho: 'Unidade', descricao: 'Coxinha crocante recheada com frango desfiado.' },
];

function parseSalgados(data) {
  if (!data || typeof data !== 'object') return null;
  for (const pageKey of Object.keys(data)) {
    const page = data[pageKey];
    if (page && (page.nome || '').toLowerCase().includes('salgado') && Array.isArray(page.dados)) {
      return page.dados
        .filter(i => (i.Status || '').toLowerCase() === 'ativo')
        .map((item, idx) => ({
          id: item.Id_Salgados || `s${idx}`,
          nome: item.Nome_Salgado || '',
          preco: Number(item.Valor_Salgado ?? 0),
          imagem: item.Url_Salgado || 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
          tamanho: 'Unidade',
          descricao: item.Descricao || `Salgado delicioso — ${item.Nome_Salgado || ''}`,
        }));
    }
  }
  // fallback: pagina2
  if (data.pagina2?.dados) {
    return data.pagina2.dados
      .filter(i => (i.Status || '').toLowerCase() === 'ativo')
      .map((item, idx) => ({
        id: item.Id_Salgados || `s${idx}`,
        nome: item.Nome_Salgado || '',
        preco: Number(item.Valor_Salgado ?? 0),
        imagem: item.Url_Salgado || 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
        tamanho: 'Unidade',
        descricao: item.Descricao || `Salgado delicioso — ${item.Nome_Salgado || ''}`,
      }));
  }
  return null;
}

export default function App() {
  const [page, setPage] = useState('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [salgadosJson, setSalgadosJson] = useState(FALLBACK_SALGADOS);

  useEffect(() => {
    fetch(JSON_URL)
      .then(r => r.json())
      .then(d => {
        const parsed = parseSalgados(d);
        if (parsed && parsed.length > 0) setSalgadosJson(parsed);
      })
      .catch(() => {});
  }, []);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <Home setPage={setPage} />;
      case 'copos':
        return <ProductListPage title="Copos Especiais" icon="🥤" products={coposEspeciais} back={() => setPage('home')} />;
      case 'salgados':
        return <ProductListPage title="Salgados" icon="🥟" products={salgadosJson} back={() => setPage('home')} />;
      case 'bolos':
        return <ProductListPage title="Bolos" icon="🎂" products={bolos} back={() => setPage('home')} />;
      case 'bebidas':
        return <ProductListPage title="Bebidas" icon="🧃" products={bebidas} back={() => setPage('home')} />;
      case 'personalizar':
        return <PersonalizarPage back={() => setPage('home')} />;
      case 'combos':
        return <CombosPage back={() => setPage('home')} />;
      case 'sobre':
        return <SobrePage back={() => setPage('home')} />;
      case 'contato':
        return <ContatoPage back={() => setPage('home')} />;
      default:
        return <Home setPage={setPage} />;
    }
  };

  return (
    <CartProvider>
      <Header page={page} setPage={setPage} setCartOpen={setCartOpen} />
      <main>{renderPage()}</main>
      <FloatingCart onClick={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </CartProvider>
  );
}
