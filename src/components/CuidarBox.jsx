import React, { useState, useEffect } from 'react'
import { Clock, CheckCircle, AlertCircle } from 'lucide-react'
import axios from 'axios'
import './CuidarBox.css'

function CuidarBox() {
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStatus()
    const interval = setInterval(fetchStatus, 60000) // Atualiza a cada minuto
    return () => clearInterval(interval)
  }, [])

  const fetchStatus = async () => {
    try {
      const response = await axios.get('/api/cuidar-box/status')
      setStatus(response.data)
    } catch (error) {
      console.error('Erro ao buscar status do Cuidar+ Box:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleConfirmar = async (compartimento) => {
    try {
      // Encontrar o medicamento correspondente ao compartimento
      const medicamentosResponse = await axios.get('/api/medicamentos')
      const medicamento = medicamentosResponse.data.find(
        (m) => m.compartimento === compartimento && m.horario === status.hora_atual
      )
      
      if (medicamento) {
        await axios.post(`/api/medicamentos/${medicamento.id}/confirmar`)
        fetchStatus()
      }
    } catch (error) {
      console.error('Erro ao confirmar medicamento:', error)
    }
  }

  if (loading) {
    return (
      <div className="cuidar-box">
        <div className="container">
          <div className="cuidar-box-card loading">
            <p>Carregando status do Cuidar+ Box...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!status) {
    return null
  }

  const compartimentos = [1, 2, 3, 4, 5]
  const temMedicamentoAgora = status.compartimentos_ativos.length > 0

  return (
    <div className="cuidar-box">
      <div className="container">
        <div className={`cuidar-box-card ${temMedicamentoAgora ? 'ativo' : ''}`}>
          <div className="cuidar-box-header">
            <h2 className="cuidar-box-title">CUIDAR+ BOX</h2>
            <div className="cuidar-box-time">
              <Clock size={24} />
              <span className="time-display">{status.hora_atual}</span>
            </div>
          </div>

          {temMedicamentoAgora && (
            <div className="cuidar-box-alert">
              <AlertCircle size={32} />
              <p className="alert-text">Hora do remédio! Verifique o compartimento que está aceso.</p>
            </div>
          )}

          <div className="compartimentos-grid">
            {compartimentos.map((num) => {
              const estaAtivo = status.compartimentos_ativos.includes(num)
              const medicamentoAtivo = status.proximo_medicamento && status.proximo_medicamento.compartimento === num
              
              return (
                <div
                  key={num}
                  className={`compartimento ${estaAtivo ? 'ativo' : ''}`}
                  onClick={() => estaAtivo && handleConfirmar(num)}
                >
                  <div className="compartimento-number">{num}</div>
                  {estaAtivo && (
                    <div className="compartimento-indicator">
                      <div className="led-on"></div>
                      <span className="indicator-text">ACESO</span>
                    </div>
                  )}
                  {medicamentoAtivo && status.proximo_medicamento && (
                    <div className="compartimento-info">
                      <p className="medicamento-nome">{status.proximo_medicamento.nome}</p>
                      <p className="medicamento-horario">{status.proximo_medicamento.horario}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {temMedicamentoAgora && (
            <button
              className="btn-confirmar"
              onClick={() => handleConfirmar(status.compartimentos_ativos[0])}
            >
              <CheckCircle size={24} />
              <span>TOMEI O REMÉDIO</span>
            </button>
          )}

          {!temMedicamentoAgora && (
            <div className="cuidar-box-status">
              <p>Todos os compartimentos estão aguardando o próximo horário.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CuidarBox

