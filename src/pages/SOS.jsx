import React, { useState, useEffect } from 'react'
import { AlertCircle, Phone, Shield, Heart, Users, AlertTriangle, CheckCircle } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import axios from 'axios'
import './SOS.css'

function SOS() {
  const [contatos, setContatos] = useState([])
  const [denuncias, setDenuncias] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchContatos()
    fetchDenuncias()
  }, [])

  const fetchContatos = async () => {
    try {
      const response = await axios.get('/api/contatos-emergencia')
      setContatos(response.data)
    } catch (error) {
      console.error('Erro ao carregar contatos:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchDenuncias = async () => {
    try {
      const response = await axios.get('/api/protecao-idoso/denuncias')
      setDenuncias(response.data)
    } catch (error) {
      console.error('Erro ao carregar informações de denúncia:', error)
    }
  }

  const handleEmergencia = async (tipo = 'samu') => {
    if (!window.confirm(`Você tem certeza que deseja ligar para ${tipo === 'samu' ? 'SAMU 192' : tipo === 'bombeiros' ? 'Bombeiros 193' : 'Polícia 190'}?`)) {
      return
    }

    try {
      const response = await axios.post('/api/sos/emergencia', null, {
        params: { tipo }
      })
      
      alert(`Chamando ${response.data.contato.nome} (${response.data.contato.telefone})...`)
      
      // Em produção, faria a ligação real
      // window.location.href = `tel:${response.data.contato.telefone}`
    } catch (error) {
      console.error('Erro ao chamar emergência:', error)
      alert('Erro ao conectar com emergência. Tente ligar diretamente.')
    }
  }

  const handleContato = (telefone) => {
    if (window.confirm(`Deseja ligar para ${telefone}?`)) {
      // Em produção, faria a ligação real
      // window.location.href = `tel:${telefone}`
      alert(`Ligando para ${telefone}...`)
    }
  }

  return (
    <div className="sos-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">🚨 SOS - Pedido de Ajuda</h1>
        </div>

        {/* Botão SOS Principal */}
        <Card className="sos-main-card">
          <div className="sos-main">
            <AlertCircle size={64} className="sos-icon" />
            <h2 className="sos-title">Emergência</h2>
            <p className="sos-description">
              Em caso de emergência, clique no botão abaixo para ligar diretamente para o SAMU 192.
            </p>
            <Button
              onClick={() => handleEmergencia('samu')}
              className="sos-button-main"
              variant="danger"
            >
              <Phone size={32} />
              <span>LIGAR PARA SAMU 192</span>
            </Button>
          </div>
        </Card>

        {/* Outros Serviços de Emergência */}
        <Card title="Outros Serviços de Emergência" icon={Phone}>
          <div className="emergencia-list">
            <div className="emergencia-item">
              <div className="emergencia-info">
                <h3>Corpo de Bombeiros</h3>
                <p>Emergências de incêndio, resgate e salvamento</p>
              </div>
              <Button
                onClick={() => handleEmergencia('bombeiros')}
                variant="danger"
                small
              >
                <Phone size={20} />
                193
              </Button>
            </div>

            <div className="emergencia-item">
              <div className="emergencia-info">
                <h3>Polícia Militar</h3>
                <p>Emergências de segurança pública</p>
              </div>
              <Button
                onClick={() => handleEmergencia('policia')}
                variant="danger"
                small
              >
                <Phone size={20} />
                190
              </Button>
            </div>
          </div>
        </Card>

        {/* Contatos de Confiança */}
        {contatos.length > 0 && (
          <Card title="Meus Contatos de Confiança" icon={Heart}>
            <div className="contatos-list">
              {contatos.map((contato) => (
                <div key={contato.id} className="contato-item">
                  <div className="contato-info">
                    <h3>{contato.nome}</h3>
                    <p>{contato.tipo}</p>
                    <p className="contato-telefone">{contato.telefone}</p>
                  </div>
                  <Button
                    onClick={() => handleContato(contato.telefone)}
                    variant="secondary"
                    small
                  >
                    <Phone size={20} />
                    Ligar
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Proteção ao Idoso */}
        {denuncias.disque_100 && (
          <Card title="Proteção ao Idoso - Denúncias" icon={Shield}>
            <div className="protecao-content">
              <AlertTriangle size={32} className="protecao-icon" />
              <p className="protecao-description">
                Se você ou alguém que você conhece está sofrendo violência, maus-tratos ou negligência, 
                não hesite em denunciar.
              </p>

              <div className="protecao-contatos">
                <div className="protecao-item">
                  <div className="protecao-info">
                    <h3>Disque 100</h3>
                    <p>{denuncias.disque_100.descricao}</p>
                  </div>
                  <Button
                    onClick={() => handleContato('100')}
                    variant="secondary"
                    small
                  >
                    <Phone size={20} />
                    100
                  </Button>
                </div>

                {denuncias.disque_181 && (
                  <div className="protecao-item">
                    <div className="protecao-info">
                      <h3>Disque 181</h3>
                      <p>{denuncias.disque_181.descricao}</p>
                    </div>
                    <Button
                      onClick={() => handleContato('181')}
                      variant="secondary"
                      small
                    >
                      <Phone size={20} />
                      181
                    </Button>
                  </div>
                )}

                {denuncias.delegacia_idoso && (
                  <div className="protecao-item">
                    <div className="protecao-info">
                      <h3>{denuncias.delegacia_idoso.nome}</h3>
                      <p>{denuncias.delegacia_idoso.endereco}</p>
                      <p className="contato-telefone">{denuncias.delegacia_idoso.telefone}</p>
                    </div>
                    <Button
                      onClick={() => handleContato(denuncias.delegacia_idoso.telefone.replace(/\D/g, ''))}
                      variant="secondary"
                      small
                    >
                      <Phone size={20} />
                      Ligar
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Card>
        )}

        {/* Dicas de Segurança */}
        <Card title="Dicas de Segurança Contra Golpes" icon={Shield}>
          <div className="seguranca-dicas">
            <div className="dica-item">
              <CheckCircle size={24} className="dica-icon" />
              <div>
                <h4>Golpes por Telefone</h4>
                <p>Nunca forneça dados pessoais ou bancários por telefone. Bancos e órgãos públicos não pedem informações sensíveis por telefone.</p>
              </div>
            </div>

            <div className="dica-item">
              <CheckCircle size={24} className="dica-icon" />
              <div>
                <h4>Golpes do PIX</h4>
                <p>Desconfie de pessoas que pedem PIX para "liberar benefícios" ou "ganhar prêmios". Governo nunca cobra para liberar benefícios.</p>
              </div>
            </div>

            <div className="dica-item">
              <CheckCircle size={24} className="dica-icon" />
              <div>
                <h4>WhatsApp Clonado</h4>
                <p>Se receber mensagem suspeita de alguém conhecido, ligue diretamente para confirmar. Golpistas usam contas clonadas.</p>
              </div>
            </div>

            <div className="dica-item">
              <CheckCircle size={24} className="dica-icon" />
              <div>
                <h4>Falsos Funcionários</h4>
                <p>Desconfie de pessoas que dizem ser funcionários de banco, órgãos públicos ou planos de saúde. Sempre verifique a identidade.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default SOS

