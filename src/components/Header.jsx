import React from 'react'
import { Sun, Moon, Type, TypeMinus, TypePlus, Menu } from 'lucide-react'
import './Header.css'

function Header({ theme, setTheme, fontSize, setFontSize }) {
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  const increaseFont = () => {
    if (fontSize === 'small') setFontSize('base')
    else if (fontSize === 'base') setFontSize('large')
  }

  const decreaseFont = () => {
    if (fontSize === 'large') setFontSize('base')
    else if (fontSize === 'base') setFontSize('small')
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1 className="logo-text">CUIDAR<span className="logo-plus">+</span></h1>
            <span className="logo-subtitle">Autocuidado para 60+</span>
          </div>
          
          <div className="header-actions">
            <button 
              className="icon-button" 
              onClick={decreaseFont}
              aria-label="Diminuir fonte"
              title="Diminuir fonte"
            >
              <TypeMinus size={24} />
            </button>
            
            <button 
              className="icon-button" 
              onClick={increaseFont}
              aria-label="Aumentar fonte"
              title="Aumentar fonte"
            >
              <TypePlus size={24} />
            </button>
            
            <button 
              className="icon-button" 
              onClick={toggleTheme}
              aria-label={`Alternar para tema ${theme === 'light' ? 'escuro' : 'claro'}`}
              title={`Tema ${theme === 'light' ? 'escuro' : 'claro'}`}
            >
              {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

