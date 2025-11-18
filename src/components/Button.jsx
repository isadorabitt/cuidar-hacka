import React from 'react'
import './Button.css'

function Button({ children, onClick, type = 'button', icon: Icon, className = '', small = false, variant = 'primary' }) {
  const buttonClass = `btn btn-${variant} ${small ? 'btn-small' : ''} ${className}`.trim()
  
  return (
    <button
      type={type}
      onClick={onClick}
      className={buttonClass}
    >
      {Icon && <Icon size={small ? 20 : 24} />}
      {children && <span>{children}</span>}
    </button>
  )
}

export default Button

