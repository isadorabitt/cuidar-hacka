import React from 'react'
import { MdTrendingUp, MdTrendingDown, MdPeople, MdMonetizationOn } from 'react-icons/md'
import { FaHeartbeat, FaUsers } from 'react-icons/fa'

const Impact = () => {
  const impacts = [
    {
      icon: <MdTrendingUp size={40} />,
      value: "+40%",
      description: "Adesão a medicamentos",
      type: "positive"
    },
    {
      icon: <MdTrendingDown size={40} />,
      value: "-60%",
      description: "Erros de medicação",
      type: "negative"
    },
    {
      icon: <FaHeartbeat size={40} />,
      value: "-30%",
      description: "Hospitalizações evitáveis",
      type: "negative"
    },
    {
      icon: <FaUsers size={40} />,
      value: "+50%",
      description: "Participação social",
      type: "positive"
    },
    {
      icon: <MdMonetizationOn size={40} />,
      value: "R$ 15-20M",
      description: "Economia anual para SUS Goiás",
      type: "highlight"
    },
    {
      icon: <MdPeople size={40} />,
      value: "400k+",
      description: "Idosos beneficiados em Goiás",
      type: "highlight"
    }
  ]

  return (
    <section id="impacto" className="impact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Impacto Social e Econômico</h2>
          <p className="section-subtitle">
            Transformando a vida dos idosos goianos com tecnologia e cuidado
          </p>
        </div>
        <div className="impact-cards">
          {impacts.map((impact, index) => (
            <div key={index} className={`impact-card ${impact.type === 'highlight' ? 'highlight' : ''}`}>
              <div className="impact-icon">{impact.icon}</div>
              <div className="impact-value">{impact.value}</div>
              <div className="impact-desc">{impact.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Impact
