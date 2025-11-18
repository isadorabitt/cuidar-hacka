import React from 'react'
import { Settings, Shield, Lock, Info, Heart } from 'lucide-react'
import Card from '../components/Card'
import './Configuracoes.css'

function Configuracoes() {
  return (
    <div className="configuracoes-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">⚙️ Configurações</h1>
        </div>

        <Card title="Privacidade e Segurança" icon={Shield}>
          <div className="config-section">
            <div className="config-item">
              <Lock size={24} />
              <div>
                <h3>Seus Dados Ficam Seguros</h3>
                <p>
                  Todos os seus dados (medicamentos, consultas, histórico médico) ficam armazenados 
                  apenas no seu dispositivo. Nunca enviamos suas informações para nuvem sem seu 
                  consentimento explícito.
                </p>
              </div>
            </div>

            <div className="config-item">
              <Shield size={24} />
              <div>
                <h3>Sem Rastreamento</h3>
                <p>
                  O CUIDAR+ não rastreia sua localização exata. Apenas utilizamos informações de 
                  região (município) para sugerir atividades e serviços próximos a você.
                </p>
              </div>
            </div>

            <div className="config-item">
              <Heart size={24} />
              <div>
                <h3>Seus Dados, Seu Controle</h3>
                <p>
                  Você pode exportar todos os seus dados a qualquer momento ou deletá-los 
                  permanentemente. Conforme a LGPD (Lei Geral de Proteção de Dados), você tem 
                  total controle sobre suas informações.
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Sobre o CUIDAR+" icon={Info}>
          <div className="about-content">
            <p className="about-description">
              O CUIDAR+ é um superapp de autocuidado desenvolvido especialmente para idosos goianos, 
              com integração direta aos programas do Governo de Goiás.
            </p>

            <div className="about-features">
              <h3>Principais Funcionalidades:</h3>
              <ul>
                <li>✅ Gestão inteligente de medicamentos com CUIDAR+ Box</li>
                <li>✅ Integração com SUS Digital Goiás</li>
                <li>✅ Conexão com Farmácia Popular (246 unidades)</li>
                <li>✅ Acesso a atividades do Programa Viva Mais e Envelhecer Saudável</li>
                <li>✅ Rede social segura para idosos goianos</li>
                <li>✅ Botão SOS integrado ao SAMU 192</li>
                <li>✅ 100% acessível e respeitando privacidade</li>
              </ul>
            </div>

            <div className="about-goias">
              <h3>Programas de Goiás Integrados:</h3>
              <ul>
                <li>🏥 SUS Digital Goiás</li>
                <li>💊 Farmácia Popular Goiás</li>
                <li>🏃 Programa Viva Mais</li>
                <li>👥 Programa Envelhecer Saudável</li>
                <li>🎓 UNATI (UFG e UEG)</li>
                <li>🏛️ Centros de Convivência do Idoso</li>
                <li>🚨 SAMU 192 Goiás</li>
                <li>🛡️ Delegacia de Proteção ao Idoso</li>
              </ul>
            </div>

            <div className="about-contact">
              <p>
                <strong>Versão:</strong> 1.0.0<br />
                <strong>Desenvolvido para:</strong> Hackathon - Ideathon Goiás<br />
                <strong>Suporte:</strong> WhatsApp (62) XXXX-XXXX
              </p>
            </div>
          </div>
        </Card>

        <Card title="Acessibilidade" icon={Settings}>
          <div className="config-section">
            <div className="config-item">
              <Info size={24} />
              <div>
                <h3>Recursos de Acessibilidade</h3>
                <p>
                  O CUIDAR+ foi desenvolvido pensando em acessibilidade total:
                </p>
                <ul className="accessibility-list">
                  <li>✅ Botões grandes (mínimo 60px)</li>
                  <li>✅ Fontes grandes (mínimo 18pt)</li>
                  <li>✅ Alto contraste (modo claro e escuro)</li>
                  <li>✅ Comandos de voz</li>
                  <li>✅ Leitor de tela integrado</li>
                  <li>✅ Modo simplificado</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Configuracoes

