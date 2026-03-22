'use client'
import { useState } from 'react'

export default function NewGeneralClientModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    logoUrl: '',
    clientName: '',
    stationName: '',
    email: '',
    password: ''
  })

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // TODO: Conectar con endpoint de clientes generales
    // const response = await fetch('/api/general-clients', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData)
    // })
    
    console.log('General client data:', formData)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <div className="modal-icon modal-icon-general">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#0ea5e9" strokeWidth="2"/>
              <circle cx="9" cy="7" r="4" stroke="#0ea5e9" strokeWidth="2"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#0ea5e9" strokeWidth="2"/>
            </svg>
          </div>
          <h2>Nuevo Cliente General</h2>
        </div>

        <p className="modal-subtitle">
          Este cliente tendrá acceso de oyente
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Logo de la emisora - Opcional</label>
            
            <div className="upload-area">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="#666" strokeWidth="2"/>
                <polyline points="17 8 12 3 7 8" stroke="#666" strokeWidth="2"/>
                <line x1="12" y1="3" x2="12" y2="15" stroke="#666" strokeWidth="2"/>
              </svg>
              <span>Subir imagen desde el equipo</span>
            </div>

            <div className="divider">
              <span>O</span>
            </div>

            <input
              type="text"
              placeholder="https://ejemplo.com/logo.png"
              value={formData.logoUrl}
              onChange={(e) => setFormData({...formData, logoUrl: e.target.value})}
              className="form-input"
            />
            <small className="form-hint">
              O ingresa la URL del logo en formato cuadrado
            </small>
          </div>

          <div className="form-group">
            <label>Nombre del cliente</label>
            <input
              type="text"
              placeholder="Radio Ejemplo"
              value={formData.clientName}
              onChange={(e) => setFormData({...formData, clientName: e.target.value})}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label>Nombre de la emisora</label>
            <input
              type="text"
              placeholder="Ejemplo 95.7 FM"
              value={formData.stationName}
              onChange={(e) => setFormData({...formData, stationName: e.target.value})}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label>Correo electrónico</label>
            <input
              type="email"
              placeholder="contacto@radioejemplo.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="form-input"
              required
            />
          </div>

          <button type="submit" className="btn-submit btn-submit-general">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2"/>
            </svg>
            Registrar Cliente General
          </button>
        </form>
      </div>
    </div>
  )
}
