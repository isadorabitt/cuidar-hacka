import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Erro capturado pelo ErrorBoundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '2rem',
          textAlign: 'center',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#F5F5F0'
        }}>
          <h1 style={{ color: '#EB5757', fontSize: '2rem', marginBottom: '1rem' }}>
            ⚠️ Erro ao carregar a aplicação
          </h1>
          <p style={{ color: '#424242', fontSize: '1.125rem', marginBottom: '1rem' }}>
            Algo deu errado. Por favor, recarregue a página.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '1rem 2rem',
              fontSize: '1.125rem',
              backgroundColor: '#4A7C59',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              minHeight: '60px'
            }}
          >
            Recarregar Página
          </button>
          {this.state.error && (
            <details style={{ marginTop: '2rem', textAlign: 'left', maxWidth: '600px' }}>
              <summary style={{ cursor: 'pointer', color: '#9E9E9E' }}>Detalhes do erro</summary>
              <pre style={{
                marginTop: '1rem',
                padding: '1rem',
                backgroundColor: '#E8E8E8',
                borderRadius: '8px',
                overflow: 'auto',
                fontSize: '0.875rem'
              }}>
                {this.state.error.toString()}
                {this.state.error.stack}
              </pre>
            </details>
          )}
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary

