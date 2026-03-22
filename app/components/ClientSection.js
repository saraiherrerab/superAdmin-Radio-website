'use client'
import { useState } from 'react'
import ClientCard from './ClientCard'
import GeneralClientCard from './GeneralClientCard'
import NewClientModal from './NewClientModal'
import NewGeneralClientModal from './NewGeneralClientModal'

export default function ClientSection({ title, subtitle, clients, type }) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const isGeneral = type === 'general'
  const sectionClass = isGeneral ? 'client-section client-section-general' : 'client-section'
  const iconBgClass = isGeneral ? 'title-icon title-icon-general' : 'title-icon'
  const btnClass = isGeneral ? 'btn-new-client btn-new-client-general' : 'btn-new-client'

  return (
    <>
      <div className={sectionClass}>
        <div className="section-header">
          <div className="section-title">
            <div className={iconBgClass}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                {isGeneral ? (
                  <>
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="white" strokeWidth="2"/>
                    <circle cx="9" cy="7" r="4" stroke="white" strokeWidth="2"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="white" strokeWidth="2"/>
                  </>
                ) : (
                  <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="white" strokeWidth="2"/>
                )}
              </svg>
            </div>
            <div>
              <h2>{title}</h2>
              <p>{subtitle}</p>
            </div>
          </div>
          <button className={btnClass} onClick={() => setIsModalOpen(true)}>
            + Nuevo Cliente
          </button>
        </div>

        <div className="clients-grid">
          {clients.map((client) => (
            isGeneral ? (
              <GeneralClientCard key={client.id} client={client} />
            ) : (
              <ClientCard key={client.id} client={client} />
            )
          ))}
        </div>
      </div>

      {isGeneral ? (
        <NewGeneralClientModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)}
        />
      ) : (
        <NewClientModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  )
}
