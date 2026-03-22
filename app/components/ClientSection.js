'use client'
import { useState } from 'react'
import ClientCard from './ClientCard'
import NewClientModal from './NewClientModal'

export default function ClientSection({ title, subtitle, clients }) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <div className="client-section">
        <div className="section-header">
          <div className="section-title">
            <div className="title-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="white" strokeWidth="2"/>
              </svg>
            </div>
            <div>
              <h2>{title}</h2>
              <p>{subtitle}</p>
            </div>
          </div>
          <button className="btn-new-client" onClick={() => setIsModalOpen(true)}>
            + Nuevo Cliente
          </button>
        </div>

        <div className="clients-grid">
          {clients.map((client) => (
            <ClientCard key={client.id} client={client} />
          ))}
        </div>
      </div>

      <NewClientModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  )
}
