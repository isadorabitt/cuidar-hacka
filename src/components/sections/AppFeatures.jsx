import React from 'react'
import { MdMedication, MdEventNote, MdDirectionsRun, MdPeople, MdEmergency, MdSecurity } from 'react-icons/md'

const AppFeatures = () => {
  const features = [
    {
      icon: <MdMedication size={48} color="#2D6A4F" />,
      title: "Gestão de Medicamentos",
      description: "Sincronização com CUIDAR+ Box, integração com Farmácia Popular Goiás (246 unidades), alertas de interação medicamentosa."
    },
    {
      icon: <MdEventNote size={48} color="#2D6A4F" />,
      title: "Gestão de Consultas",
      description: "Integração com SUS Digital Goiás, agendamento facilitado em UBS e CAIS, lembretes inteligentes."
    },
    {
      icon: <MdDirectionsRun size={48} color="#2D6A4F" />,
      title: "Incentivo a Atividades",
      description: "Conexão com Programa Viva Mais, Envelhecer Saudável, Centros de Convivência e UNATI (UFG e UEG)."
    },
    {
      icon: <MdPeople size={48} color="#2D6A4F" />,
      title: "Rede Social Segura",
      description: "Rede social moderada entre idosos goianos. Troca de saberes, indicações de profissionais."
    },
    {
      icon: <MdEmergency size={48} color="#FB8500" />,
      title: "Botão SOS",
      description: "Emergência direta para SAMU 192 Goiás. Integração com Defesa Civil e Delegacia de Proteção ao Idoso."
    },
    {
      icon: <MdSecurity size={48} color="#2D6A4F" />,
      title: "100% Privacidade",
      description: "Dados 100% locais. Sem rastreamento, sem venda de dados. Total conformidade com LGPD."
    }
  ]

  return (
    <section id="funcionalidades" className="features-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Superapp Integrado</h2>
          <p className="section-subtitle">
            Funcionalidades completas de autocuidado conectadas ao CUIDAR+ Box
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card-main">
              <div className="feature-icon-main">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AppFeatures
