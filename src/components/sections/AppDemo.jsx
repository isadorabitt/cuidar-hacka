import React, { useState } from 'react'
import { FiSmartphone, FiClock, FiUsers, FiActivity, FiShield, FiCalendar, FiAlertCircle } from 'react-icons/fi'
import { MdMedication, MdEventNote, MdAccessTime } from 'react-icons/md'

const AppDemo = () => {
  const [activeScreen, setActiveScreen] = useState('home')

  const screens = {
    home: {
      title: 'Tela Principal',
      icon: <FiSmartphone size={24} />,
      content: (
        <div className="app-screen-content">
          <div className="app-screen-header">
            <h4>Bom dia, Maria!</h4>
            <p className="app-time">Hoje, 20 Nov • 14:30</p>
          </div>

          <div className="app-card app-card-primary">
            <div className="card-icon">
              <MdMedication size={40} />
            </div>
            <div className="card-content">
              <h5>Próximo medicamento</h5>
              <p className="card-time">às 15:00 - Losartana 50mg</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>

          <div className="app-quick-actions">
            <div className="quick-action">
              <FiClock size={24} />
              <span>Histórico</span>
            </div>
            <div className="quick-action">
              <MdEventNote size={24} />
              <span>Consultas</span>
            </div>
            <div className="quick-action active">
              <FiActivity size={24} />
              <span>Atividades</span>
            </div>
          </div>
        </div>
      )
    },
    medication: {
      title: 'Medicamentos',
      icon: <MdMedication size={24} />,
      content: (
        <div className="app-screen-content">
          <div className="app-screen-header">
            <h4>Seus Medicamentos</h4>
            <p className="app-time">5 medicamentos ativos</p>
          </div>
          <div className="medication-list">
            <div className="medication-item active">
              <div className="med-indicator"></div>
              <div className="med-info">
                <h5>Losartana 50mg</h5>
                <p>08:00 e 20:00 • Compartimento 1</p>
              </div>
              <div className="med-status">Próximo</div>
            </div>
            <div className="medication-item">
              <div className="med-indicator"></div>
              <div className="med-info">
                <h5>Metformina 850mg</h5>
                <p>08:00, 14:00 e 20:00 • Compart. 2</p>
              </div>
              <div className="med-status">Tomado</div>
            </div>
            <div className="medication-item">
              <div className="med-indicator"></div>
              <div className="med-info">
                <h5>Atorvastatina 20mg</h5>
                <p>22:00 • Compartimento 3</p>
              </div>
              <div className="med-status">Agendado</div>
            </div>
          </div>
        </div>
      )
    },
    social: {
      title: 'Rede Social',
      icon: <FiUsers size={24} />,
      content: (
        <div className="app-screen-content">
          <div className="app-screen-header">
            <h4>Círculos de Sabedoria</h4>
            <p className="app-time">Conecte-se com outros idosos</p>
          </div>
          <div className="social-feed">
            <div className="social-post">
              <div className="post-author">
                <div className="author-avatar">JM</div>
                <div className="author-info">
                  <h5>João Mendes</h5>
                  <p>Grupo: Memórias de Goiânia</p>
                </div>
              </div>
              <p className="post-content">
                Alguém lembra da antiga rodoviária? Que saudade daqueles tempos...
              </p>
              <div className="post-actions">
                <span>❤️ 24</span>
                <span>💬 8 comentários</span>
              </div>
            </div>
            <div className="social-post">
              <div className="post-author">
                <div className="author-avatar">AS</div>
                <div className="author-info">
                  <h5>Ana Silva</h5>
                  <p>Grupo: Receitas da Vovó</p>
                </div>
              </div>
              <p className="post-content">
                Compartilhei minha receita de empadão goiano. Experimentem!
              </p>
              <div className="post-actions">
                <span>❤️ 45</span>
                <span>💬 12 comentários</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    health: {
      title: 'Saúde',
      icon: <FiCalendar size={24} />,
      content: (
        <div className="app-screen-content">
          <div className="app-screen-header">
            <h4>Informações de Saúde</h4>
            <p className="app-time">Tudo sobre seus cuidados</p>
          </div>

          {/* Medicamento Detalhado */}
          <div className="health-card">
            <div className="health-card-header">
              <MdMedication size={28} color="#2D6A4F" />
              <h5>Seu Medicamento Explicado</h5>
            </div>
            <div className="medication-detail">
              <p className="med-name">Losartana 50mg</p>
              <p className="med-simple">Para controlar a pressão alta</p>
              <div className="med-composition">
                <span className="label">Princípio Ativo:</span>
                <span>Losartana Potássica</span>
              </div>
              <div className="med-generic">
                <FiAlertCircle size={20} color="#FFB703" />
                <span>Genérico disponível: R$ 8,90 na Farmácia Popular</span>
              </div>
            </div>
          </div>

          {/* Avisos Importantes */}
          <div className="health-alert">
            <FiAlertCircle size={24} color="#FB8500" />
            <p>Nunca tome remédio de outra pessoa! O que funciona para seu vizinho pode não ser adequado para você.</p>
          </div>

          {/* Calendário de Exames */}
          <div className="health-card">
            <div className="health-card-header">
              <FiCalendar size={28} color="#2D6A4F" />
              <h5>Próximos Exames</h5>
            </div>
            <div className="exams-list">
              <div className="exam-item urgent">
                <div className="exam-date">Mar/2025</div>
                <div className="exam-info">
                  <p className="exam-name">Exame de Próstata</p>
                  <p className="exam-desc">Prevenção anual obrigatória</p>
                </div>
              </div>
              <div className="exam-item">
                <div className="exam-date">Jun/2025</div>
                <div className="exam-info">
                  <p className="exam-name">Check-up Cardiológico</p>
                  <p className="exam-desc">Acompanhamento semestral</p>
                </div>
              </div>
            </div>
          </div>

          {/* Consultas */}
          <div className="health-card">
            <div className="health-card-header">
              <MdAccessTime size={28} color="#2D6A4F" />
              <h5>Acompanhamento</h5>
            </div>
            <div className="appointment-track">
              <div className="track-item">
                <div className="track-status waiting">Aguardando</div>
                <p className="track-text">Consulta marcada há 45 dias</p>
                <p className="track-detail">Tempo médio: 30-60 dias</p>
              </div>
              <div className="track-item">
                <div className="track-status scheduled">Retorno agendado</div>
                <p className="track-text">Em 15 dias para avaliar tratamento</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    safety: {
      title: 'Segurança',
      icon: <FiShield size={24} />,
      content: (
        <div className="app-screen-content">
          <div className="app-screen-header">
            <h4>Central de Segurança</h4>
            <p className="app-time">Seus dados estão protegidos</p>
          </div>
          <div className="safety-features">
            <div className="safety-card">
              <div className="safety-icon emergency">🚨</div>
              <h5>Botão SOS</h5>
              <p>Acione SAMU 192 com um toque</p>
              <button className="btn-emergency">Emergência</button>
            </div>
            <div className="safety-card">
              <div className="safety-icon">🔒</div>
              <h5>Privacidade Total</h5>
              <p>Dados 100% locais, sem rastreamento</p>
            </div>
            <div className="safety-card">
              <div className="safety-icon">👨‍👩‍👧‍👦</div>
              <h5>Contatos de Emergência</h5>
              <p>3 familiares cadastrados</p>
            </div>
          </div>
        </div>
      )
    }
  }

  return (
    <section id="demo" className="app-demo-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">CUIDAR+ App</h2>
          <p className="section-subtitle">
            Experimente o aplicativo completo de autocuidado para idosos
          </p>
        </div>

        <div className="app-demo-container">
          {/* Phone mockup */}
          <div className="phone-mockup">
            <div className="phone-frame">
              <div className="phone-notch"></div>
              <div className="phone-screen">
                {screens[activeScreen].content}
              </div>
              <div className="phone-home-indicator"></div>
            </div>
          </div>

          {/* Feature tabs */}
          <div className="app-demo-tabs">
            <h3>Funcionalidades do App</h3>
            <div className="tabs-container">
              {Object.keys(screens).map((screenKey) => (
                <button
                  key={screenKey}
                  className={`demo-tab ${activeScreen === screenKey ? 'active' : ''}`}
                  onClick={() => setActiveScreen(screenKey)}
                >
                  <div className="tab-icon">{screens[screenKey].icon}</div>
                  <span>{screens[screenKey].title}</span>
                </button>
              ))}
            </div>
            <div className="demo-features-list">
              <div className="feature-item">
                <div className="feature-check">✓</div>
                <div>
                  <h4>Linguagem Clara e Simples</h4>
                  <p>Medicamentos explicados de forma fácil de entender, sem termos técnicos</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-check">✓</div>
                <div>
                  <h4>Genéricos e Farmácia Popular</h4>
                  <p>Mostra opções de genéricos com mesmo princípio ativo e preços acessíveis</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-check">✓</div>
                <div>
                  <h4>Calendário de Exames Preventivos</h4>
                  <p>Lembra exames obrigatórios como próstata, mama, cardiológico</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-check">✓</div>
                <div>
                  <h4>Acompanhamento de Consultas</h4>
                  <p>Mostra tempo de espera e agenda retornos automaticamente</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AppDemo
