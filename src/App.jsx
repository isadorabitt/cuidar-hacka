import React from 'react'
import './App.css'
import './index.css'

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header-landing">
        <div className="container">
          <div className="header-nav">
            <div className="logo-header">
              <span className="logo-icon">💚</span>
              <span className="logo-text-header">CUIDAR<span className="logo-plus">+</span></span>
            </div>
            <nav className="nav-menu">
              <a href="#produto">Produto</a>
              <a href="#funcionalidades">Funcionalidades</a>
              <a href="#integracao">Integração Goiás</a>
              <a href="#impacto">Impacto</a>
            </nav>
            <button className="btn-demo">Ver Demo</button>
          </div>
        </div>
      </header>

      {/* Hero Section - FOCO NO PRODUTO */}
      <section className="hero-product">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content-left">
              <div className="tag-badge">💡 Hackathon Ideathon Goiás</div>
              <h1 className="hero-main-title">
                CUIDAR<span className="hero-plus">+</span>
              </h1>
              <p className="hero-slogan">
                Hardware + Software integrados para autocuidado inteligente
              </p>
              <p className="hero-description">
                O primeiro companheiro inteligente de autocuidado para idosos goianos, 
                que combina <strong>CUIDAR+ Box</strong> (dispositivo físico) com superapp 
                conectado aos programas do Governo de Goiás.
              </p>
              <div className="hero-buttons">
                <button className="btn-primary-hero">Conhecer o Produto</button>
                <button className="btn-secondary-hero">Ver Demonstração</button>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-icon">💊</div>
                  <div className="stat-info">
                    <div className="stat-number">+40%</div>
                    <div className="stat-label">Adesão medicamentos</div>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">🚨</div>
                  <div className="stat-info">
                    <div className="stat-number">-60%</div>
                    <div className="stat-label">Erros de medicação</div>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">👥</div>
                  <div className="stat-info">
                    <div className="stat-number">+50%</div>
                    <div className="stat-label">Participação social</div>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">🏥</div>
                  <div className="stat-info">
                    <div className="stat-number">-30%</div>
                    <div className="stat-label">Hospitalizações</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-product-showcase">
              <div className="product-card-large">
                <div className="product-header">
                  <div className="product-badge">
                    <span className="badge-icon">📦</span>
                    <span>CUIDAR+ BOX</span>
                  </div>
                </div>
                <div className="product-visual">
                  <div className="device-main">
                    <div className="device-screen">
                      <div className="screen-time">08:15</div>
                      <div className="screen-label">Cuidar+Box</div>
                    </div>
                    <div className="device-button">
                      <div className="button-icon">🎤</div>
                      <div className="button-text">GRAVAR HORÁRIO</div>
                    </div>
                  </div>
                  
                  <div className="device-compartments">
                    <div className="compartment-grid">
                      <div className="compartment active">
                        <div className="compartment-led"></div>
                        <div className="compartment-number">1</div>
                      </div>
                      <div className="compartment">
                        <div className="compartment-number">2</div>
                      </div>
                      <div className="compartment">
                        <div className="compartment-number">3</div>
                      </div>
                      <div className="compartment">
                        <div className="compartment-number">4</div>
                      </div>
                      <div className="compartment">
                        <div className="compartment-number">5</div>
                      </div>
                    </div>
                    <div className="confirm-button">
                      <span>CONFIRMAR</span>
                    </div>
                  </div>
                </div>
                <div className="product-features-mini">
                  <div className="mini-feature">
                    <span className="mini-icon">🎤</span>
                    <span>Voz</span>
                  </div>
                  <div className="mini-feature">
                    <span className="mini-icon">📱</span>
                    <span>App</span>
                  </div>
                  <div className="mini-feature">
                    <span className="mini-icon">💡</span>
                    <span>LED</span>
                  </div>
                  <div className="mini-feature">
                    <span className="mini-icon">🔊</span>
                    <span>Som</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Produto Section */}
      <section id="produto" className="product-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">O CUIDAR+ BOX</h2>
            <p className="section-subtitle">
              Organizador inteligente de medicamentos com tecnologia integrada
            </p>
          </div>
          <div className="product-details-grid">
            <div className="product-feature-detail">
              <div className="feature-detail-icon">📦</div>
              <h3>5 Compartimentos</h3>
              <p>Cada compartimento ilumina quando chega o horário do medicamento. Simples e intuitivo.</p>
            </div>
            <div className="product-feature-detail">
              <div className="feature-detail-icon">⏰</div>
              <h3>Display Digital</h3>
              <p>Mostra o horário exato e o nome do medicamento. Facilita o uso para idosos.</p>
            </div>
            <div className="product-feature-detail">
              <div className="feature-detail-icon">🎤</div>
              <h3>Configuração por Voz</h3>
              <p>"Adicionar remédio às 8 e 15". Sem necessidade de digitar ou escrever.</p>
            </div>
            <div className="product-feature-detail">
              <div className="feature-detail-icon">💡</div>
              <h3>LED Inteligente</h3>
              <p>O compartimento correto acende quando é hora do remédio. Impossível errar.</p>
            </div>
            <div className="product-feature-detail">
              <div className="feature-detail-icon">🔘</div>
              <h3>Botão de Confirmação</h3>
              <p>Grande e acessível. Ideal para idosos com dificuldades motoras.</p>
            </div>
            <div className="product-feature-detail">
              <div className="feature-detail-icon">📱</div>
              <h3>Sincronização com App</h3>
              <p>Conecta via Bluetooth com o superapp. Tudo sincronizado.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Funcionalidades Section */}
      <section id="funcionalidades" className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Superapp Integrado</h2>
            <p className="section-subtitle">
              Funcionalidades completas de autocuidado conectadas ao CUIDAR+ Box
            </p>
          </div>
          <div className="features-grid">
            <div className="feature-card-main">
              <div className="feature-icon-main">💊</div>
              <h3>Gestão de Medicamentos</h3>
              <p>Sincronização com CUIDAR+ Box, integração com Farmácia Popular Goiás (246 unidades), alertas de interação medicamentosa.</p>
            </div>
            <div className="feature-card-main">
              <div className="feature-icon-main">📅</div>
              <h3>Gestão de Consultas</h3>
              <p>Integração com SUS Digital Goiás, agendamento facilitado em UBS e CAIS, lembretes inteligentes.</p>
            </div>
            <div className="feature-card-main">
              <div className="feature-icon-main">🏃</div>
              <h3>Incentivo a Atividades</h3>
              <p>Conexão com Programa Viva Mais, Envelhecer Saudável, Centros de Convivência e UNATI (UFG e UEG).</p>
            </div>
            <div className="feature-card-main">
              <div className="feature-icon-main">👥</div>
              <h3>Rede Social Segura</h3>
              <p>Rede social moderada entre idosos goianos. Troca de saberes, indicações de profissionais.</p>
            </div>
            <div className="feature-card-main">
              <div className="feature-icon-main">🚨</div>
              <h3>Botão SOS</h3>
              <p>Emergência direta para SAMU 192 Goiás. Integração com Defesa Civil e Delegacia de Proteção ao Idoso.</p>
            </div>
            <div className="feature-card-main">
              <div className="feature-icon-main">🔒</div>
              <h3>100% Privacidade</h3>
              <p>Dados 100% locais. Sem rastreamento, sem venda de dados. Total conformidade com LGPD.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Integração Goiás */}
      <section id="integracao" className="integration-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Integração com Programas de Goiás</h2>
            <p className="section-subtitle">
              Conectado diretamente à infraestrutura pública estadual
            </p>
          </div>
          <div className="integration-grid">
            <div className="integration-card">🏥 SUS Digital Goiás</div>
            <div className="integration-card">💊 Farmácia Popular (246 unidades)</div>
            <div className="integration-card">🏃 Programa Viva Mais</div>
            <div className="integration-card">👥 Envelhecer Saudável</div>
            <div className="integration-card">🎓 UNATI (UFG e UEG)</div>
            <div className="integration-card">🏛️ Centros de Convivência</div>
            <div className="integration-card">🚨 SAMU 192</div>
            <div className="integration-card">🛡️ Delegacia do Idoso</div>
          </div>
        </div>
      </section>

      {/* Impacto Section */}
      <section id="impacto" className="impact-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Impacto Social e Econômico</h2>
            <p className="section-subtitle">
              Transformando a vida dos idosos goianos
            </p>
          </div>
          <div className="impact-cards">
            <div className="impact-card">
              <div className="impact-value">+40%</div>
              <div className="impact-desc">Adesão a medicamentos</div>
            </div>
            <div className="impact-card">
              <div className="impact-value">-60%</div>
              <div className="impact-desc">Erros de medicação</div>
            </div>
            <div className="impact-card">
              <div className="impact-value">-30%</div>
              <div className="impact-desc">Hospitalizações evitáveis</div>
            </div>
            <div className="impact-card">
              <div className="impact-value">+50%</div>
              <div className="impact-desc">Participação social</div>
            </div>
            <div className="impact-card highlight">
              <div className="impact-value">R$ 15-20M</div>
              <div className="impact-desc">Economia anual para SUS Goiás</div>
            </div>
            <div className="impact-card highlight">
              <div className="impact-value">400k+</div>
              <div className="impact-desc">Idosos beneficiados em Goiás</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Dignidade, Autonomia e Conexão</h2>
            <p className="cta-text">
              Transformando a vida dos idosos goianos através da tecnologia
            </p>
            <button className="btn-cta-large">Conhecer Mais Sobre o Projeto</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-landing">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              CUIDAR<span className="logo-plus">+</span>
            </div>
            <p className="footer-text">
              © 2024 CUIDAR+ — Hackathon Ideathon Goiás | Superapp de Autocuidado para 60+
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
