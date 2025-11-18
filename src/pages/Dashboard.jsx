import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Pill, Calendar, Activity, Users, AlertCircle, Clock, MapPin } from 'lucide-react'
import CuidarBox from '../components/CuidarBox'
import Card from '../components/Card'
import TestConnection from '../components/TestConnection'
import axios from 'axios'
import './Dashboard.css'

function Dashboard() {
  useEffect(() => {
    console.log('✅ Dashboard carregado!')
  }, [])
  const [dashboardData, setDashboardData] = useState({
    medicamentos_hoje: 0,
    consultas_proximas: [],
    atividades_sugeridas: [],
    posts_recentes: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('/api/dashboard')
      setDashboardData(response.data)
    } catch (error) {
      console.error('Erro ao carregar dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
  }

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1 className="page-title">Olá! 👋</h1>
          <p className="page-subtitle">Bem-vindo ao CUIDAR+, seu companheiro de autocuidado</p>
        </div>

        {/* Debug - Teste de Conexão */}
        <TestConnection />

        {/* Cuidar+ Box Status */}
        <CuidarBox />

        {/* Cards rápidos */}
        <div className="dashboard-quick-actions">
          <Link to="/sos" className="quick-action-card sos-card">
            <AlertCircle size={32} />
            <div>
              <h3>Emergência</h3>
              <p>SOS - Peça ajuda</p>
            </div>
          </Link>
          
          <Link to="/medicamentos" className="quick-action-card">
            <Pill size={32} />
            <div>
              <h3>{dashboardData.medicamentos_hoje} Remédios</h3>
              <p>Hoje</p>
            </div>
          </Link>
        </div>

        {/* Consultas próximas */}
        {dashboardData.consultas_proximas.length > 0 && (
          <Card title="Próximas Consultas" icon={Calendar}>
            <div className="consultas-list">
              {dashboardData.consultas_proximas.map((consulta) => (
                <div key={consulta.id} className="consulta-item">
                  <div className="consulta-date">
                    <span className="date-day">{formatDate(consulta.data).split('/')[0]}</span>
                    <span className="date-month">{formatDate(consulta.data).split('/')[1]}</span>
                  </div>
                  <div className="consulta-info">
                    <h4>{consulta.especialidade}</h4>
                    <p>
                      <MapPin size={16} /> {consulta.unidade}
                    </p>
                    <p>
                      <Clock size={16} /> {consulta.horario}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/consultas" className="card-link">Ver todas as consultas →</Link>
          </Card>
        )}

        {/* Atividades sugeridas */}
        {dashboardData.atividades_sugeridas.length > 0 && (
          <Card title="Atividades Sugeridas" icon={Activity}>
            <div className="atividades-list">
              {dashboardData.atividades_sugeridas.map((atividade) => (
                <div key={atividade.id} className="atividade-item">
                  <Activity size={24} className="atividade-icon" />
                  <div className="atividade-info">
                    <h4>{atividade.nome}</h4>
                    <p>
                      <MapPin size={16} /> {atividade.local}
                    </p>
                    <p>
                      <Clock size={16} /> {atividade.horario}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/atividades" className="card-link">Ver todas as atividades →</Link>
          </Card>
        )}

        {/* Posts recentes da rede */}
        {dashboardData.posts_recentes.length > 0 && (
          <Card title="Rede CUIDAR+" icon={Users}>
            <div className="posts-list">
              {dashboardData.posts_recentes.map((post) => (
                <div key={post.id} className="post-item">
                  <div className="post-header">
                    <strong>{post.autor}</strong>
                    <span className="post-date">{formatDate(post.data)}</span>
                  </div>
                  <p className="post-content">{post.conteudo}</p>
                  <div className="post-footer">
                    <span className="post-likes">👍 {post.likes || 0}</span>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/rede-social" className="card-link">Ver mais posts →</Link>
          </Card>
        )}
      </div>
    </div>
  )
}

export default Dashboard

