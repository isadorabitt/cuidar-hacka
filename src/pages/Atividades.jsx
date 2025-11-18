import React, { useState, useEffect } from 'react'
import { Activity, MapPin, Clock, Users, Calendar, Filter, Search } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import axios from 'axios'
import './Atividades.css'

function Atividades() {
  const [atividades, setAtividades] = useState([])
  const [programas, setProgramas] = useState({})
  const [centros, setCentros] = useState([])
  const [unati, setUnati] = useState({})
  const [loading, setLoading] = useState(true)
  const [filtro, setFiltro] = useState({ tipo: '', programa: '' })

  useEffect(() => {
    fetchAtividades()
    fetchProgramas()
    fetchCentros()
    fetchUnati()
  }, [])

  useEffect(() => {
    fetchAtividades()
  }, [filtro])

  const fetchAtividades = async () => {
    try {
      const params = {}
      if (filtro.tipo) params.tipo = filtro.tipo
      if (filtro.programa) params.programa = filtro.programa
      
      const response = await axios.get('/api/atividades', { params })
      setAtividades(response.data)
    } catch (error) {
      console.error('Erro ao carregar atividades:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchProgramas = async () => {
    try {
      const response = await axios.get('/api/programas-goias/viva-mais')
      setProgramas(response.data)
    } catch (error) {
      console.error('Erro ao carregar programas:', error)
    }
  }

  const fetchCentros = async () => {
    try {
      const response = await axios.get('/api/programas-goias/centros-convivencia')
      setCentros(response.data)
    } catch (error) {
      console.error('Erro ao carregar centros:', error)
    }
  }

  const fetchUnati = async () => {
    try {
      const response = await axios.get('/api/programas-goias/unati')
      setUnati(response.data)
    } catch (error) {
      console.error('Erro ao carregar UNATI:', error)
    }
  }

  const atividadesFiltradas = atividades.filter(ativ => {
    if (filtro.tipo && ativ.tipo !== filtro.tipo) return false
    if (filtro.programa && ativ.programa !== filtro.programa) return false
    return true
  })

  const tipos = ['Física', 'Social', 'Cultural']
  const programasList = ['Viva Mais', 'Envelhecer Saudável', 'UNATI']

  return (
    <div className="atividades-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">🎯 Atividades</h1>
        </div>

        {/* Filtros */}
        <Card className="filters-card">
          <div className="filters">
            <div className="filter-group">
              <Filter size={20} />
              <label htmlFor="tipo">Tipo:</label>
              <select
                id="tipo"
                value={filtro.tipo}
                onChange={(e) => setFiltro({ ...filtro, tipo: e.target.value })}
              >
                <option value="">Todos</option>
                {tipos.map(tipo => (
                  <option key={tipo} value={tipo}>{tipo}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="programa">Programa:</label>
              <select
                id="programa"
                value={filtro.programa}
                onChange={(e) => setFiltro({ ...filtro, programa: e.target.value })}
              >
                <option value="">Todos</option>
                {programasList.map(prog => (
                  <option key={prog} value={prog}>{prog}</option>
                ))}
              </select>
            </div>

            {(filtro.tipo || filtro.programa) && (
              <Button
                onClick={() => setFiltro({ tipo: '', programa: '' })}
                variant="secondary"
                small
              >
                Limpar Filtros
              </Button>
            )}
          </div>
        </Card>

        {/* Programas de Goiás */}
        {programas.nome && (
          <Card title={`Programa ${programas.nome}`} icon={Activity}>
            <div className="programa-info">
              <p className="programa-descricao">{programas.descricao}</p>
              <div className="programa-stats">
                <div className="stat-item">
                  <Activity size={24} />
                  <div>
                    <strong>{programas.equipamentos}</strong>
                    <p>Equipamentos</p>
                  </div>
                </div>
                <div className="stat-item">
                  <MapPin size={24} />
                  <div>
                    <strong>{programas.localidades?.length || 0}</strong>
                    <p>Localidades</p>
                  </div>
                </div>
              </div>
              {programas.atividades && (
                <div className="atividades-disponiveis">
                  <h3>Atividades Disponíveis:</h3>
                  <div className="atividades-tags">
                    {programas.atividades.map((ativ, index) => (
                      <span key={index} className="tag">{ativ}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Atividades */}
        {loading ? (
          <p>Carregando atividades...</p>
        ) : atividadesFiltradas.length === 0 ? (
          <Card>
            <p className="empty-state">Nenhuma atividade encontrada com os filtros selecionados.</p>
          </Card>
        ) : (
          <Card title="Atividades Disponíveis" icon={Activity}>
            <div className="atividades-list">
              {atividadesFiltradas.map((atividade) => (
                <div key={atividade.id} className="atividade-item">
                  <div className="atividade-icon-wrapper">
                    <Activity size={32} className={`atividade-icon tipo-${atividade.tipo}`} />
                  </div>
                  <div className="atividade-info">
                    <div className="atividade-header">
                      <h3>{atividade.nome}</h3>
                      <span className={`atividade-badge badge-${atividade.programa.replace(/\s+/g, '-').toLowerCase()}`}>
                        {atividade.programa}
                      </span>
                    </div>
                    <p className="atividade-descricao">{atividade.descricao}</p>
                    <div className="atividade-details">
                      <p>
                        <MapPin size={18} /> {atividade.local}
                      </p>
                      <p>
                        <MapPin size={18} /> {atividade.endereco}
                      </p>
                      <p>
                        <Clock size={18} /> {atividade.horario}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Centros de Convivência */}
        {centros.length > 0 && (
          <Card title="Centros de Convivência do Idoso em Goiás" icon={Users}>
            <div className="centros-list">
              {centros.map((centro, index) => (
                <div key={index} className="centro-item">
                  <h3>{centro.nome}</h3>
                  <p>
                    <MapPin size={18} /> {centro.endereco}
                  </p>
                  <p>
                    📞 {centro.telefone}
                  </p>
                  {centro.atividades && (
                    <div className="centro-atividades">
                      <strong>Atividades:</strong>
                      <div className="atividades-tags">
                        {centro.atividades.map((ativ, idx) => (
                          <span key={idx} className="tag">{ativ}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* UNATI */}
        {(unati.unati_ufg || unati.unati_ueg) && (
          <Card title="UNATI - Universidades da Terceira Idade" icon={Calendar}>
            <div className="unati-list">
              {unati.unati_ufg && (
                <div className="unati-item">
                  <h3>{unati.unati_ufg.nome}</h3>
                  <p>
                    <MapPin size={18} /> {unati.unati_ufg.endereco}
                  </p>
                  <p>
                    📞 {unati.unati_ufg.telefone}
                  </p>
                  {unati.unati_ufg.cursos && (
                    <div className="unati-cursos">
                      <strong>Cursos:</strong>
                      <div className="atividades-tags">
                        {unati.unati_ufg.cursos.map((curso, idx) => (
                          <span key={idx} className="tag">{curso}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {unati.unati_ueg && (
                <div className="unati-item">
                  <h3>{unati.unati_ueg.nome}</h3>
                  <p>
                    <MapPin size={18} /> {unati.unati_ueg.endereco}
                  </p>
                  <p>
                    📞 {unati.unati_ueg.telefone}
                  </p>
                  {unati.unati_ueg.cursos && (
                    <div className="unati-cursos">
                      <strong>Cursos:</strong>
                      <div className="atividades-tags">
                        {unati.unati_ueg.cursos.map((curso, idx) => (
                          <span key={idx} className="tag">{curso}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}

export default Atividades

