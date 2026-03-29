import React from 'react';
import './StaticPages.css';

export function SobrePage({ back }) {
  return (
    <div className="static-page page-wrapper">
      <div className="container">
        <button className="back-btn" onClick={back}>← Voltar</button>
        <div className="static-hero">
          <span className="static-icon">🍇</span>
          <h1 className="section-title">Sobre Nós</h1>
        </div>
        <div className="static-content">
          <div className="about-card">
            <h2>🌙 Açaí da Madruga</h2>
            <p>
              Nascemos da paixão por fazer o melhor açaí da região! Trabalhamos com ingredientes frescos
              e selecionados para garantir que cada copo seja uma experiência única.
            </p>
            <p>
              Nossa missão é simples: levar felicidade em cada colherada, seja tarde da noite ou no começo do dia.
              Aqui você monta o açaí do jeito que quiser, com os complementos que você ama!
            </p>
          </div>
          <div className="about-grid">
            <div className="about-item">
              <span>🏆</span>
              <h3>Qualidade</h3>
              <p>Açaí 100% puro e natural, sem conservantes</p>
            </div>
            <div className="about-item">
              <span>⚡</span>
              <h3>Rapidez</h3>
              <p>Entrega rápida para Macau, Ilha I e Ilha II</p>
            </div>
            <div className="about-item">
              <span>❤️</span>
              <h3>Amor</h3>
              <p>Feito com carinho em cada detalhe</p>
            </div>
            <div className="about-item">
              <span>✨</span>
              <h3>Variedade</h3>
              <p>Monte do seu jeito com dezenas de combinações</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContatoPage({ back }) {
  return (
    <div className="static-page page-wrapper">
      <div className="container">
        <button className="back-btn" onClick={back}>← Voltar</button>
        <div className="static-hero">
          <span className="static-icon">📞</span>
          <h1 className="section-title">Contato</h1>
        </div>
        <div className="contato-grid">
          <div className="contato-card">
            <span>💬</span>
            <h3>WhatsApp</h3>
            <p>Fale conosco diretamente!</p>
            <a href="https://wa.me/5584996002433" target="_blank" rel="noreferrer" className="btn-primary" style={{display:'inline-flex', marginTop:10}}>
              Chamar no WhatsApp
            </a>
          </div>
          <div className="contato-card">
            <span>📍</span>
            <h3>Área de Entrega</h3>
            <p>Macau — Taxa: R$ 2,00</p>
            <p>Ilha I — Taxa: R$ 5,00</p>
            <p>Ilha II — Taxa: R$ 7,00</p>
          </div>
          <div className="contato-card">
            <span>🕐</span>
            <h3>Horário</h3>
            <p>Todos os dias</p>
            <p>das 18h às 00h</p>
          </div>
        </div>
      </div>
    </div>
  );
}
