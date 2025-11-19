import React from 'react'
import { FiMic } from 'react-icons/fi'
import { MdMedication } from 'react-icons/md'
import { IoMdNotifications } from 'react-icons/io'
import { IoCheckmarkCircle } from 'react-icons/io5'

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      icon: <FiMic size={56} />,
      title: "Configure por Voz",
      description: 'Fale naturalmente: "Tomo Losartana às 8h e 20h". O CUIDAR+ entende e programa automaticamente.',
      color: "#2D6A4F"
    },
    {
      number: 2,
      icon: <MdMedication size={56} />,
      title: "Carregue os Compartimentos",
      description: "Coloque os medicamentos nos compartimentos iluminados. LEDs coloridos guiam todo o processo.",
      color: "#52B788"
    },
    {
      number: 3,
      icon: <IoMdNotifications size={56} />,
      title: "Receba Alertas Inteligentes",
      description: "No horário certo: som, LED piscante, vibração suave e notificação no app dos familiares.",
      color: "#FFB703"
    },
    {
      number: 4,
      icon: <IoCheckmarkCircle size={56} />,
      title: "Confirme a Dose",
      description: "Botão grande e acessível. Sistema registra adesão e envia relatório para médico via app.",
      color: "#FB8500"
    }
  ]

  return (
    <section className="how-it-works-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Como Funciona</h2>
          <p className="section-subtitle">
            4 passos simples para autonomia completa no cuidado com a saúde
          </p>
        </div>
        <div className="steps-timeline">
          {steps.map((step, index) => (
            <div key={step.number} className="step-card-improved">
              {index < steps.length - 1 && (
                <div className="step-connector" style={{ background: `linear-gradient(180deg, ${step.color} 0%, ${steps[index + 1].color} 100%)` }} />
              )}
              <div className="step-icon-circle" style={{
                background: `linear-gradient(135deg, ${step.color} 0%, ${step.color}dd 100%)`,
                boxShadow: `0 8px 24px ${step.color}40`
              }}>
                {step.icon}
              </div>
              <div className="step-content">
                <div className="step-badge" style={{ background: step.color }}>
                  Passo {step.number}
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
