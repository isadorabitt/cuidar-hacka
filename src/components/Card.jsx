import React from 'react'
import './Card.css'

function Card({ title, icon: Icon, children, className = '' }) {
  return (
    <div className={`card ${className}`}>
      {title && (
        <div className="card-header">
          {Icon && <Icon size={24} className="card-icon" />}
          <h2 className="card-title">{title}</h2>
        </div>
      )}
      <div className="card-content">{children}</div>
    </div>
  )
}

export default Card

