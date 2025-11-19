import React from 'react'
import { FiPackage, FiClock, FiMic, FiVolume2, FiCircle, FiSmartphone, FiBattery, FiMoon } from 'react-icons/fi'
import { MdLightbulb, MdVibration } from 'react-icons/md'

const ProductFeatures = () => {
  const features = [
    {
      icon: <FiPackage size={48} />,
      title: "5 Compartimentos Inteligentes",
      description: "Cada compartimento ilumina quando chega o horário. LED colorido indica urgência e prioridade.",
      featured: true,
      gradient: "linear-gradient(135deg, #2D6A4F 0%, #52B788 100%)"
    },
    {
      icon: <FiClock size={40} />,
      title: "Display LCD Grande",
      description: "Letras grandes com alto contraste. Mostra horário, dia e nome do medicamento.",
      gradient: "linear-gradient(135deg, #52B788 0%, #95D5B2 100%)"
    },
    {
      icon: <FiMic size={40} />,
      title: "Controle por Voz",
      description: "Configure tudo falando naturalmente em português.",
      gradient: "linear-gradient(135deg, #FFB703 0%, #FFC933 100%)"
    },
    {
      icon: <FiVolume2 size={40} />,
      title: "Alertas Sonoros",
      description: "Som suave e ajustável. Não-agressivo.",
      gradient: "linear-gradient(135deg, #FB8500 0%, #FF6B35 100%)"
    },
    {
      icon: <MdLightbulb size={40} />,
      title: "Iluminação LED",
      description: "Cores que indicam diferentes tipos de medicação.",
      gradient: "linear-gradient(135deg, #95D5B2 0%, #52B788 100%)"
    },
    {
      icon: <MdVibration size={40} />,
      title: "Alerta Vibratório",
      description: "Vibração suave para quem tem dificuldades auditivas.",
      gradient: "linear-gradient(135deg, #2D6A4F 0%, #1B4332 100%)"
    },
    {
      icon: <FiCircle size={40} />,
      title: "Botões Extra-Grandes",
      description: "80x80mm - ideal para mobilidade reduzida.",
      gradient: "linear-gradient(135deg, #52B788 0%, #2D6A4F 100%)"
    },
    {
      icon: <FiSmartphone size={40} />,
      title: "Bluetooth 5.0",
      description: "Sincronização automática com app. Histórico completo.",
      gradient: "linear-gradient(135deg, #FFB703 0%, #FB8500 100%)"
    },
    {
      icon: <FiBattery size={40} />,
      title: "Bateria 30 Dias",
      description: "Longa duração com alerta de bateria baixa.",
      gradient: "linear-gradient(135deg, #52B788 0%, #95D5B2 100%)"
    },
    {
      icon: <FiMoon size={40} />,
      title: "Modo Noturno",
      description: "Luz e som reduzidos. Não atrapalha o sono.",
      gradient: "linear-gradient(135deg, #1B4332 0%, #2D6A4F 100%)"
    }
  ]

  return (
    <section id="produto" className="product-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Características do CUIDAR+ BOX</h2>
          <p className="section-subtitle">
            Hardware projetado para autonomia e acessibilidade total
          </p>
        </div>
        <div className="product-bento-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`product-feature-bento ${feature.featured ? 'featured' : ''}`}
              style={{
                background: feature.gradient
              }}
            >
              <div className="bento-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductFeatures
