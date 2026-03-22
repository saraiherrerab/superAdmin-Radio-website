'use client'
import { useState, useEffect } from 'react'

export default function EditGeneralClientModal({ isOpen, onClose, client }) {
  const [formData, setFormData] = useState({
    logoUrl: '',
    clientName: '',
    stationName: '',
    email: '',
    password: ''
  })

  useEffect(() => {
    if (client) {
      setFormData({
        logoUrl: client.logoUrl || '',
        clientName: client.name || '',
        stationName: client.station || '',
        email: client.email || '',
        password: ''
      })
    }
  }, [client])

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // TODO: Conectar con endpoint de actualización de clientes generales
    // const response = await fetch(`/api/general-clients/${client.id}`, {
    //   method: 'PUT',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData)
    // })
    
    console.log('Updated general client data:', formData)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <div className="modal-icon modal-icon-general">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="#0ea5e9" strokeWidth="2"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="#0ea5e9" strokeWidth="2"/>
            </svg>
          </div>
          <h2>Editar Cliente General</h2>
        </div>

        <p className="modal-subtitle">
          Actualiza la información del cliente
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
            />
          </div>

          <button type="submit" className="btn-submit btn-submit-general">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="white" strokeWidth="2"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="white" strokeWidth="2"/>
            </svg>
            Actualizar Cliente
          </button>
        </form>
      </div>
    </div>
  )
}
