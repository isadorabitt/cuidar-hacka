import React from 'react'
import { FiPackage, FiSmartphone } from 'react-icons/fi'

const Technology = () => {
  const hardwareFeatures = [
    "Display LCD retroiluminado",
    "5 Compartimentos com LED RGB",
    "Sensor de abertura de compartimentos",
    "Microfone para comandos de voz",
    "Alto-falante para alertas",
    "Bluetooth 5.0",
    "Bateria recarregável Li-Ion",
    "Processador ARM de baixo consumo"
  ]

  const softwareFeatures = [
    "Gestão completa de medicamentos",
    "Integração com SUS Digital Goiás",
    "Lembretes de consultas médicas",
    "Histórico de adesão ao tratamento",
    "Compartilhamento com familiares",
    "Conexão com Farmácia Popular",
    "Alertas de interação medicamentosa",
    "Botão SOS para emergências"
  ]

  return (
    <section className="technology-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Hardware + Software Integrados</h2>
          <p className="section-subtitle">
            A combinação perfeita entre dispositivo físico e aplicativo inteligente
          </p>
        </div>
        <div className="tech-split">
          <div className="tech-column">
            <div className="tech-icon-large">
              <FiPackage size={80} color="#2D6A4F" />
            </div>
            <h3>CUIDAR+ Box (Hardware)</h3>
            <ul className="tech-list">
              {hardwareFeatures.map((feature, index) => (
                <li key={index}>✓ {feature}</li>
              ))}
            </ul>
          </div>
          <div className="tech-divider"></div>
          <div className="tech-column">
            <div className="tech-icon-large">
              <FiSmartphone size={80} color="#2D6A4F" />
            </div>
            <h3>CUIDAR+ App (Software)</h3>
            <ul className="tech-list">
              {softwareFeatures.map((feature, index) => (
                <li key={index}>✓ {feature}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Technology
