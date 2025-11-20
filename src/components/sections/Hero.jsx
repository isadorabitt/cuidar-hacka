import React from 'react'
import { FiPackage } from 'react-icons/fi'
import { MdMedication, MdEmergency, MdGroups, MdLocalHospital } from 'react-icons/md'

const Hero = () => {
  return (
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
              <a href="#produto" className="btn-primary-hero">Conhecer o Produto</a>
              <a href="#demo" className="btn-secondary-hero">Ver Demonstração</a>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-icon">
                  <MdMedication size={32} color="#2D6A4F" />
                </div>
                <div className="stat-info">
                  <div className="stat-number">+40%</div>
                  <div className="stat-label">Adesão medicamentos</div>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <MdEmergency size={32} color="#FB8500" />
                </div>
                <div className="stat-info">
                  <div className="stat-number">-60%</div>
                  <div className="stat-label">Erros de medicação</div>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <MdGroups size={32} color="#2D6A4F" />
                </div>
                <div className="stat-info">
                  <div className="stat-number">+50%</div>
                  <div className="stat-label">Participação social</div>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <MdLocalHospital size={32} color="#FB8500" />
                </div>
                <div className="stat-info">
                  <div className="stat-number">-30%</div>
                  <div className="stat-label">Hospitalizações</div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-product-showcase">
            <div className="product-image-container">
              <div className="product-badge-floating">
                <FiPackage size={20} />
                <span>CUIDAR+ BOX</span>
              </div>

              <img
                src="/src/assets/product_images/WhatsApp Image 2025-11-19 at 11.07.41(2).jpeg"
                alt="CUIDAR+ Box - Organizador inteligente de medicamentos com display e compartimentos iluminados"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
