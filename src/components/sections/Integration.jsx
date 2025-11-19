import React from 'react'
import { MdLocalHospital, MdLocalPharmacy, MdFitnessCenter, MdGroups, MdSchool, MdHomeWork, MdEmergency, MdSecurity } from 'react-icons/md'

const Integration = () => {
  const integrations = [
    { icon: <MdLocalHospital size={32} />, name: "SUS Digital Goiás" },
    { icon: <MdLocalPharmacy size={32} />, name: "Farmácia Popular (246 unidades)" },
    { icon: <MdFitnessCenter size={32} />, name: "Programa Viva Mais" },
    { icon: <MdGroups size={32} />, name: "Envelhecer Saudável" },
    { icon: <MdSchool size={32} />, name: "UNATI (UFG e UEG)" },
    { icon: <MdHomeWork size={32} />, name: "Centros de Convivência" },
    { icon: <MdEmergency size={32} />, name: "SAMU 192" },
    { icon: <MdSecurity size={32} />, name: "Delegacia do Idoso" }
  ]

  return (
    <section id="integracao" className="integration-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Integração com Programas de Goiás</h2>
          <p className="section-subtitle">
            Conectado diretamente à infraestrutura pública estadual
          </p>
        </div>
        <div className="integration-grid">
          {integrations.map((integration, index) => (
            <div key={index} className="integration-card">
              <div className="integration-icon">{integration.icon}</div>
              <span>{integration.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Integration
