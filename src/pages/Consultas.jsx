import React, { useState, useEffect } from 'react'
import { Plus, Calendar, MapPin, Clock, FileText, Phone, Search } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import axios from 'axios'
import './Consultas.css'

function Consultas() {
  const [consultas, setConsultas] = useState([])
  const [unidadesSUS, setUnidadesSUS] = useState({ ubs: [], cais: [] })
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    tipo: 'Consulta',
    especialidade: '',
    unidade: '',
    endereco: '',
    data: '',
    horario: '',
    observacoes: ''
  })

  useEffect(() => {
    fetchConsultas()
    fetchUnidadesSUS()
  }, [])

  const fetchConsultas = async () => {
    try {
      const response = await axios.get('/api/consultas')
      setConsultas(response.data)
    } catch (error) {
      console.error('Erro ao carregar consultas:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUnidadesSUS = async () => {
    try {
      const response = await axios.get('/api/sus-goias/unidades')
      setUnidadesSUS(response.data)
    } catch (error) {
      console.error('Erro ao carregar unidades SUS:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/consultas', formData)
      setShowForm(false)
      setFormData({
        tipo: 'Consulta',
        especialidade: '',
        unidade: '',
        endereco: '',
        data: '',
        horario: '',
        observacoes: ''
      })
      fetchConsultas()
    } catch (error) {
      console.error('Erro ao adicionar consulta:', error)
      alert('Erro ao adicionar consulta. Tente novamente.')
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', { 
      weekday: 'long',
      day: '2-digit', 
      month: 'long',
      year: 'numeric'
    })
  }

  const formatDateShort = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', { 
      day: '2-digit', 
      month: '2-digit',
      year: 'numeric'
    })
  }

  const consultasFuturas = consultas.filter(c => {
    const consultaDate = new Date(c.data)
    const hoje = new Date()
    hoje.setHours(0, 0, 0, 0)
    return consultaDate >= hoje
  }).sort((a, b) => new Date(a.data) - new Date(b.data))

  const consultasPassadas = consultas.filter(c => {
    const consultaDate = new Date(c.data)
    const hoje = new Date()
    hoje.setHours(0, 0, 0, 0)
    return consultaDate < hoje
  }).sort((a, b) => new Date(b.data) - new Date(a.data))

  return (
    <div className="consultas-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">📅 Minhas Consultas</h1>
          <Button onClick={() => setShowForm(!showForm)} icon={Plus}>
            {showForm ? 'Cancelar' : 'Agendar Consulta'}
          </Button>
        </div>

        {showForm && (
          <Card className="form-card">
            <form onSubmit={handleSubmit} className="consulta-form">
              <h2>Adicionar Nova Consulta</h2>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="tipo">Tipo *</label>
                  <select
                    id="tipo"
                    value={formData.tipo}
                    onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                    required
                  >
                    <option value="Consulta">Consulta</option>
                    <option value="Exame">Exame</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="especialidade">Especialidade *</label>
                  <input
                    type="text"
                    id="especialidade"
                    value={formData.especialidade}
                    onChange={(e) => setFormData({ ...formData, especialidade: e.target.value })}
                    required
                    placeholder="Ex: Cardiologia"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="unidade">Unidade de Saúde *</label>
                <input
                  type="text"
                  id="unidade"
                  value={formData.unidade}
                  onChange={(e) => setFormData({ ...formData, unidade: e.target.value })}
                  required
                  placeholder="Ex: CAIS Novo Mundo"
                />
              </div>

              <div className="form-group">
                <label htmlFor="endereco">Endereço *</label>
                <input
                  type="text"
                  id="endereco"
                  value={formData.endereco}
                  onChange={(e) => setFormData({ ...formData, endereco: e.target.value })}
                  required
                  placeholder="Ex: Av. T-4, 1223"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="data">Data *</label>
                  <input
                    type="date"
                    id="data"
                    value={formData.data}
                    onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="horario">Horário *</label>
                  <input
                    type="time"
                    id="horario"
                    value={formData.horario}
                    onChange={(e) => setFormData({ ...formData, horario: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="observacoes">Observações</label>
                <textarea
                  id="observacoes"
                  value={formData.observacoes}
                  onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                  rows="3"
                  placeholder="Ex: Levar Cartão SUS e RG"
                />
              </div>

              <Button type="submit" className="btn-primary">
                Salvar Consulta
              </Button>
            </form>
          </Card>
        )}

        {unidadesSUS.ubs.length > 0 && (
          <Card title="Unidades SUS Goiás" icon={MapPin}>
            <div className="unidades-list">
              <h3>UBS - Unidades Básicas de Saúde</h3>
              {unidadesSUS.ubs.map((ubs, index) => (
                <div key={index} className="unidade-item">
                  <div>
                    <h4>{ubs.nome}</h4>
                    <p>
                      <MapPin size={16} /> {ubs.endereco}
                    </p>
                    <p>
                      <Phone size={16} /> {ubs.telefone}
                    </p>
                  </div>
                </div>
              ))}
              
              <h3 style={{ marginTop: 'var(--spacing-lg)' }}>CAIS - Centros de Atenção Integrada à Saúde</h3>
              {unidadesSUS.cais && unidadesSUS.cais.map((cais, index) => (
                <div key={index} className="unidade-item">
                  <div>
                    <h4>{cais.nome}</h4>
                    <p>
                      <MapPin size={16} /> {cais.endereco}
                    </p>
                    <p>
                      <Phone size={16} /> {cais.telefone}
                    </p>
                    {cais.especialidades && (
                      <p className="especialidades">
                        Especialidades: {cais.especialidades.join(', ')}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {loading ? (
          <p>Carregando consultas...</p>
        ) : consultasFuturas.length === 0 && consultasPassadas.length === 0 ? (
          <Card>
            <p className="empty-state">Nenhuma consulta agendada ainda.</p>
            <p className="empty-state-hint">Clique em "Agendar Consulta" para começar.</p>
          </Card>
        ) : (
          <>
            {consultasFuturas.length > 0 && (
              <Card title="Próximas Consultas" icon={Calendar}>
                <div className="consultas-list">
                  {consultasFuturas.map((consulta) => (
                    <div key={consulta.id} className="consulta-item futura">
                      <div className="consulta-date-card">
                        <span className="date-day">{new Date(consulta.data).getDate()}</span>
                        <span className="date-month">
                          {new Date(consulta.data).toLocaleDateString('pt-BR', { month: 'short' })}
                        </span>
                      </div>
                      <div className="consulta-details">
                        <h3>{consulta.especialidade}</h3>
                        <p className="consulta-tipo">{consulta.tipo}</p>
                        <p>
                          <MapPin size={18} /> {consulta.unidade}
                        </p>
                        <p>
                          <MapPin size={18} /> {consulta.endereco}
                        </p>
                        <p>
                          <Clock size={18} /> {consulta.horario}
                        </p>
                        <p className="consulta-date-full">{formatDate(consulta.data)}</p>
                        {consulta.observacoes && (
                          <div className="consulta-observacoes">
                            <FileText size={18} />
                            <p>{consulta.observacoes}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {consultasPassadas.length > 0 && (
              <Card title="Consultas Anteriores" icon={Calendar}>
                <div className="consultas-list">
                  {consultasPassadas.map((consulta) => (
                    <div key={consulta.id} className="consulta-item passada">
                      <div className="consulta-date-card passada">
                        <span className="date-day">{new Date(consulta.data).getDate()}</span>
                        <span className="date-month">
                          {new Date(consulta.data).toLocaleDateString('pt-BR', { month: 'short' })}
                        </span>
                      </div>
                      <div className="consulta-details">
                        <h3>{consulta.especialidade}</h3>
                        <p className="consulta-tipo">{consulta.tipo}</p>
                        <p>
                          <MapPin size={18} /> {consulta.unidade}
                        </p>
                        <p className="consulta-date-full">{formatDateShort(consulta.data)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Consultas

