import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Pill, Calendar, Activity, Users, AlertCircle, Settings } from 'lucide-react'
import './Navigation.css'

function Navigation() {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Home, label: 'Início' },
    { path: '/medicamentos', icon: Pill, label: 'Remédios' },
    { path: '/consultas', icon: Calendar, label: 'Consultas' },
    { path: '/atividades', icon: Activity, label: 'Atividades' },
    { path: '/rede-social', icon: Users, label: 'Rede' },
    { path: '/sos', icon: AlertCircle, label: 'SOS', highlight: true },
    { path: '/configuracoes', icon: Settings, label: 'Config' },
  ]

  return (
    <nav className="navigation" role="navigation" aria-label="Navegação principal">
      <div className="navigation-content">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? 'active' : ''} ${item.highlight ? 'highlight' : ''}`}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={24} />
              <span className="nav-label">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default Navigation

