import React, { useEffect, useState } from 'react'
import axios from 'axios'

// Componente temporário para testar conexão
function TestConnection() {
  const [status, setStatus] = useState('testando...')

  useEffect(() => {
    const test = async () => {
      try {
        console.log('🔍 Testando conexão com backend...')
        const response = await axios.get('/api/health')
        console.log('✅ Backend respondeu:', response.data)
        setStatus('✅ Backend conectado!')
      } catch (error) {
        console.error('❌ Erro ao conectar com backend:', error)
        setStatus(`❌ Erro: ${error.message}`)
      }
    }
    test()
  }, [])

  return (
    <div style={{
      padding: '1rem',
      margin: '1rem',
      backgroundColor: '#f0f0f0',
      borderRadius: '8px',
      fontSize: '0.875rem'
    }}>
      Status da Conexão: {status}
    </div>
  )
}

export default TestConnection

