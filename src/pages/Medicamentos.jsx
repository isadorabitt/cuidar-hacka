import React, { useState, useEffect } from 'react'
import { Plus, Pill, Clock, Trash2, MapPin, Search } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import axios from 'axios'
import './Medicamentos.css'

function Medicamentos() {
  const [medicamentos, setMedicamentos] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    nome: '',
    horario: '',
    compartimento: 1,
    dosagem: '',
    quantidade: 30
  })
  const [farmacias, setFarmacias] = useState([])

  useEffect(() => {
    fetchMedicamentos()
    fetchFarmacias()
  }, [])

  const fetchMedicamentos = async () => {
    try {
      const response = await axios.get('/api/medicamentos')
      setMedicamentos(response.data)
    } catch (error) {
      console.error('Erro ao carregar medicamentos:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchFarmacias = async () => {
    try {
      const response = await axios.get('/api/farmacia-popular/unidades')
      setFarmacias(response.data)
    } catch (error) {
      console.error('Erro ao carregar farmácias:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/medicamentos', formData)
      setShowForm(false)
      setFormData({ nome: '', horario: '', compartimento: 1, dosagem: '', quantidade: 30 })
      fetchMedicamentos()
    } catch (error) {
      console.error('Erro ao adicionar medicamento:', error)
      alert('Erro ao adicionar medicamento. Tente novamente.')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja remover este medicamento?')) {
      try {
        await axios.delete(`/api/medicamentos/${id}`)
        fetchMedicamentos()
      } catch (error) {
        console.error('Erro ao remover medicamento:', error)
      }
    }
  }

  const handleConfirmar = async (id) => {
    try {
      await axios.post(`/api/medicamentos/${id}/confirmar`)
      alert('Medicamento confirmado! ✅')
    } catch (error) {
      console.error('Erro ao confirmar medicamento:', error)
    }
  }

  const medicamentosPorHorario = medicamentos.reduce((acc, med) => {
    if (!acc[med.horario]) acc[med.horario] = []
    acc[med.horario].push(med)
    return acc
  }, {})

  const horariosOrdenados = Object.keys(medicamentosPorHorario).sort()

  return (
    <div className="medicamentos-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">💊 Meus Remédios</h1>
          <Button onClick={() => setShowForm(!showForm)} icon={Plus}>
            {showForm ? 'Cancelar' : 'Adicionar Remédio'}
          </Button>
        </div>

        {showForm && (
          <Card className="form-card">
            <form onSubmit={handleSubmit} className="medicamento-form">
              <h2>Adicionar Novo Remédio</h2>
              
              <div className="form-group">
                <label htmlFor="nome">Nome do Remédio *</label>
                <input
                  type="text"
                  id="nome"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  required
                  placeholder="Ex: Captopril"
                />
              </div>

              <div className="form-row">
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

                <div className="form-group">
                  <label htmlFor="compartimento">Compartimento *</label>
                  <select
                    id="compartimento"
                    value={formData.compartimento}
                    onChange={(e) => setFormData({ ...formData, compartimento: parseInt(e.target.value) })}
                    required
                  >
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                    <option value={4}>4</option>
                    <option value={5}>5</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="dosagem">Dosagem</label>
                  <input
                    type="text"
                    id="dosagem"
                    value={formData.dosagem}
                    onChange={(e) => setFormData({ ...formData, dosagem: e.target.value })}
                    placeholder="Ex: 25mg"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="quantidade">Quantidade</label>
                  <input
                    type="number"
                    id="quantidade"
                    value={formData.quantidade}
                    onChange={(e) => setFormData({ ...formData, quantidade: parseInt(e.target.value) })}
                    min="1"
                  />
                </div>
              </div>

              <Button type="submit" className="btn-primary">
                Salvar Remédio
              </Button>
            </form>
          </Card>
        )}

        {loading ? (
          <p>Carregando medicamentos...</p>
        ) : medicamentos.length === 0 ? (
          <Card>
            <p className="empty-state">Nenhum medicamento cadastrado ainda.</p>
            <p className="empty-state-hint">Clique em "Adicionar Remédio" para começar.</p>
          </Card>
        ) : (
          <div className="medicamentos-list">
            {horariosOrdenados.map((horario) => (
              <Card key={horario} className="horario-group">
                <div className="horario-header">
                  <Clock size={24} />
                  <h2 className="horario-title">{horario}</h2>
                </div>
                
                <div className="medicamentos-horario">
                  {medicamentosPorHorario[horario].map((med) => (
                    <div key={med.id} className="medicamento-item">
                      <div className="medicamento-info">
                        <div className="medicamento-header">
                          <Pill size={24} className="medicamento-icon" />
                          <div>
                            <h3 className="medicamento-nome">{med.nome}</h3>
                            <p className="medicamento-detalhes">
                              {med.dosagem && `${med.dosagem} • `}
                              Compartimento {med.compartimento} • {med.quantidade} comprimidos
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="medicamento-actions">
                        <Button
                          onClick={() => handleConfirmar(med.id)}
                          className="btn-confirm"
                          small
                        >
                          ✓ Tomar
                        </Button>
                        <button
                          onClick={() => handleDelete(med.id)}
                          className="btn-icon"
                          aria-label="Remover medicamento"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}

        {farmacias.length > 0 && (
          <Card title="Farmácia Popular Goiás" icon={MapPin}>
            <div className="farmacias-list">
              {farmacias.map((farmacia, index) => (
                <div key={index} className="farmacia-item">
                  <div>
                    <h3>{farmacia.nome}</h3>
                    <p>
                      <MapPin size={16} /> {farmacia.endereco}
                    </p>
                    <p>
                      📞 {farmacia.telefone}
                    </p>
                    {farmacia.medicamentos_disponiveis && (
                      <p className="medicamentos-disponiveis">
                        Disponível: {farmacia.medicamentos_disponiveis.join(', ')}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}

export default Medicamentos

