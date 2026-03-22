'use client'
import { useState } from 'react'
import EditGeneralClientModal from './EditGeneralClientModal'

export default function GeneralClientCard({ client }) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  return (
    <>
      <div className="client-card">
        <div className="client-header">
          <span className={`status-badge ${client.active ? 'active' : 'inactive'}`}>
            {client.active ? 'Activo' : 'Inactivo'}
          </span>
          <label className="toggle">
            <input type="checkbox" checked={client.active} readOnly />
            <span className="slider"></span>
          </label>
        </div>

        <div className="client-body">
          <div className="client-icon client-icon-general">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#0ea5e9" strokeWidth="2"/>
              <circle cx="12" cy="12" r="3" fill="#0ea5e9"/>
            </svg>
          </div>

          <div className="client-info">
            <h3>{client.name}</h3>
            <p className="client-station client-station-general">{client.station}</p>
            <div className="client-email">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="#666" strokeWidth="2"/>
                <path d="M3 7l9 6 9-6" stroke="#666" strokeWidth="2"/>
              </svg>
              <span>{client.email}</span>
            </div>
            <div className="client-password">
              <span>Contraseña</span>
              <span className="password-dots">••••••••</span>
              <button className="show-password">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="#666" strokeWidth="2"/>
                  <circle cx="12" cy="12" r="3" stroke="#666" strokeWidth="2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="client-actions">
          <button className="btn-action" onClick={() => setIsEditModalOpen(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="2"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Editar
          </button>
          <button className="btn-action btn-action-general">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2"/>
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2"/>
            </svg>
            A Premium
          </button>
          <button className="btn-action btn-delete">
            Eliminar
          </button>
        </div>
      </div>

      <EditGeneralClientModal 
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        client={client}
      />
    </>
  )
}
