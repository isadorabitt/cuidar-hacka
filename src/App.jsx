import React from 'react'
import './App.css'
import './index.css'
import { FiHeart } from 'react-icons/fi'

// Components
import Hero from './components/sections/Hero'
import ProductGallery from './components/sections/ProductGallery'
import HowItWorks from './components/sections/HowItWorks'
import ProductFeatures from './components/sections/ProductFeatures'
import Technology from './components/sections/Technology'
import AppFeatures from './components/sections/AppFeatures'
import Integration from './components/sections/Integration'
import Impact from './components/sections/Impact'
import AppDemo from './components/sections/AppDemo'

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header-landing">
        <div className="container">
          <div className="header-nav">
            <div className="logo-header">
              <FiHeart size={28} color="#2D6A4F" />
              <span className="logo-text-header">CUIDAR<span className="logo-plus">+</span></span>
            </div>
            <nav className="nav-menu">
              <a href="#produto">Produto</a>
              <a href="#funcionalidades">Funcionalidades</a>
              <a href="#integracao">Integração Goiás</a>
              <a href="#impacto">Impacto</a>
            </nav>
            <a href="#demo" className="btn-demo">Ver Demo</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <Hero />

      {/* Product Gallery */}
      <ProductGallery />

      {/* How It Works */}
      <HowItWorks />

      {/* Product Features */}
      <ProductFeatures />

      {/* Technology */}
      <Technology />

      {/* App Demo */}
      <AppDemo />

      {/* Superapp Integrado */}
      <AppFeatures />

      {/* Integração com Programas de Goiás */}
      <Integration />

      {/* Impacto Social e Econômico */}
      <Impact />

      {/* CTA Final */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Dignidade, Autonomia e Conexão</h2>
            <p className="cta-text">
              Transformando a vida dos idosos goianos através da tecnologia
            </p>
            <a href="#produto" className="btn-cta-large">Conhecer Mais Sobre o Projeto</a>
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
