import React, { useState, useEffect } from 'react'
import { Users, Heart, MessageCircle, Plus, ThumbsUp, AlertTriangle } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import axios from 'axios'
import './RedeSocial.css'

function RedeSocial() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    autor: '',
    conteudo: '',
    tipo: 'Conquista'
  })

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const response = await axios.get('/api/rede-social/posts')
      setPosts(response.data.sort((a, b) => new Date(b.data) - new Date(a.data)))
    } catch (error) {
      console.error('Erro ao carregar posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.autor || !formData.conteudo) {
      alert('Por favor, preencha todos os campos.')
      return
    }
    
    try {
      await axios.post('/api/rede-social/posts', formData)
      setShowForm(false)
      setFormData({ autor: '', conteudo: '', tipo: 'Conquista' })
      fetchPosts()
    } catch (error) {
      console.error('Erro ao criar post:', error)
      alert('Erro ao criar post. Tente novamente.')
    }
  }

  const handleLike = async (postId) => {
    try {
      await axios.post(`/api/rede-social/posts/${postId}/like`)
      fetchPosts()
    } catch (error) {
      console.error('Erro ao curtir post:', error)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const hoje = new Date()
    const diffTime = Math.abs(hoje - date)
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) return 'Hoje'
    if (diffDays === 1) return 'Ontem'
    if (diffDays < 7) return `${diffDays} dias atrás`
    
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
  }

  const getTipoIcon = (tipo) => {
    switch (tipo) {
      case 'Conquista': return '🎉'
      case 'Dica': return '💡'
      case 'Receita': return '🍳'
      case 'Historia': return '📖'
      default: return '💬'
    }
  }

  const getTipoColor = (tipo) => {
    switch (tipo) {
      case 'Conquista': return 'var(--amarelo-ipe)'
      case 'Dica': return 'var(--verde-cerrado)'
      case 'Receita': return 'var(--laranja-pequi)'
      case 'Historia': return 'var(--verde-cerrado-claro)'
      default: return 'var(--cinza-medio)'
    }
  }

  return (
    <div className="rede-social-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">👥 Rede CUIDAR+</h1>
          <Button onClick={() => setShowForm(!showForm)} icon={Plus}>
            {showForm ? 'Cancelar' : 'Novo Post'}
          </Button>
        </div>

        <Card className="rede-info-card">
          <div className="rede-info">
            <Users size={32} />
            <div>
              <h2>Rede Social Segura para Idosos Goianos</h2>
              <p>Compartilhe conquistas, dicas, receitas e histórias com outros idosos de Goiás.</p>
              <div className="rede-features">
                <div className="feature-item">
                  <AlertTriangle size={20} />
                  <span>Moderação ativa para garantir segurança</span>
                </div>
                <div className="feature-item">
                  <Heart size={20} />
                  <span>Troca de saberes e experiências</span>
                </div>
                <div className="feature-item">
                  <MessageCircle size={20} />
                  <span>Comunidade acolhedora e respeitosa</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {showForm && (
          <Card className="form-card">
            <form onSubmit={handleSubmit} className="post-form">
              <h2>Compartilhar com a Rede</h2>
              
              <div className="form-group">
                <label htmlFor="autor">Seu Nome *</label>
                <input
                  type="text"
                  id="autor"
                  value={formData.autor}
                  onChange={(e) => setFormData({ ...formData, autor: e.target.value })}
                  required
                  placeholder="Ex: Dona Maria (Goiânia)"
                />
              </div>

              <div className="form-group">
                <label htmlFor="tipo">Tipo de Post *</label>
                <select
                  id="tipo"
                  value={formData.tipo}
                  onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                  required
                >
                  <option value="Conquista">🎉 Conquista</option>
                  <option value="Dica">💡 Dica</option>
                  <option value="Receita">🍳 Receita</option>
                  <option value="Historia">📖 História</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="conteudo">O que você quer compartilhar? *</label>
                <textarea
                  id="conteudo"
                  value={formData.conteudo}
                  onChange={(e) => setFormData({ ...formData, conteudo: e.target.value })}
                  required
                  rows="5"
                  placeholder="Compartilhe sua conquista, dica, receita ou história..."
                  maxLength={500}
                />
                <span className="char-count">{formData.conteudo.length}/500</span>
              </div>

              <Button type="submit" className="btn-primary">
                Publicar
              </Button>
            </form>
          </Card>
        )}

        {loading ? (
          <p>Carregando posts...</p>
        ) : posts.length === 0 ? (
          <Card>
            <p className="empty-state">Ainda não há posts na rede.</p>
            <p className="empty-state-hint">Seja o primeiro a compartilhar algo!</p>
          </Card>
        ) : (
          <div className="posts-list">
            {posts.map((post) => (
              <Card key={post.id} className="post-card">
                <div className="post-header">
                  <div className="post-author-info">
                    <div className="post-avatar">
                      {getTipoIcon(post.tipo)}
                    </div>
                    <div>
                      <h3 className="post-author">{post.autor}</h3>
                      <span className="post-date">{formatDate(post.data)}</span>
                    </div>
                  </div>
                  <span 
                    className="post-tipo"
                    style={{ backgroundColor: getTipoColor(post.tipo) }}
                  >
                    {post.tipo}
                  </span>
                </div>

                <div className="post-content">
                  <p>{post.conteudo}</p>
                </div>

                <div className="post-footer">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="like-button"
                    aria-label="Curtir post"
                  >
                    <ThumbsUp size={20} />
                    <span>{post.likes || 0}</span>
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}

        <Card className="rede-rules-card">
          <h3>Regras da Rede</h3>
          <ul className="rede-rules">
            <li>✅ Seja respeitoso e acolhedor</li>
            <li>✅ Compartilhe apenas informações verificadas</li>
            <li>❌ Não compartilhe conselhos médicos</li>
            <li>❌ Não venda produtos ou serviços</li>
            <li>❌ Não compartilhe informações pessoais</li>
          </ul>
          <p className="rede-moderation">
            Todos os posts são moderados para garantir um ambiente seguro e acolhedor.
          </p>
        </Card>
      </div>
    </div>
  )
}

export default RedeSocial

