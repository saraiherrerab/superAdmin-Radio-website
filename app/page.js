'use client'
import { useState } from 'react'
import Header from './components/Header'
import StatsCard from './components/StatsCard'
import TabButton from './components/TabButton'
import SearchBar from './components/SearchBar'
import ClientSection from './components/ClientSection'

export default function Home() {
  const [activeTab, setActiveTab] = useState('general')

  const premiumClients = [
    {
      id: 1,
      name: 'Radio Estrella',
      station: 'Estrella FM',
      email: 'estrella@radio.com',
      active: true,
      type: 'premium'
    },
    {
      id: 2,
      name: 'Radio Nueva',
      station: 'Nueva FM 88.3',
      email: 'nueva@radio.com',
      active: true,
      type: 'premium'
    }
  ]

  const generalClients = [
    {
      id: 3,
      name: 'Radio Tropical',
      station: 'Tropical 100.5',
      email: 'tropical@radio.com',
      active: true,
      type: 'general'
    },
    {
      id: 4,
      name: 'Radio Clásica',
      station: 'Clásica 101.1',
      email: 'clasica@radio.com',
      active: false,
      type: 'general'
    }
  ]

  return (
    <>
      <Header />
      <main className="main-content">
        <div className="stats-container">
          <StatsCard 
            icon="📻" 
            label="Total" 
            value="4" 
            bgColor="#f3e8ff"
          />
          <StatsCard 
            icon="👥" 
            label="General" 
            value="2" 
            bgColor="#dbeafe"
          />
          <StatsCard 
            icon="👑" 
            label="Premium" 
            value="2" 
            bgColor="#fef3c7"
          />
        </div>

        <div className="tabs-container">
          <TabButton 
            active={activeTab === 'premium'}
            icon="👑"
            label="Premium"
            onClick={() => setActiveTab('premium')}
          />
          <TabButton 
            active={activeTab === 'general'}
            icon="👥"
            label="General"
            onClick={() => setActiveTab('general')}
          />
        </div>

        <SearchBar 
          placeholder={activeTab === 'premium' ? 'Buscar en clientes premium...' : 'Buscar en clientes generales...'}
        />

        {activeTab === 'premium' ? (
          <ClientSection 
            title="Clientes Premium"
            subtitle="2 clientes con acceso completo"
            clients={premiumClients}
            type="premium"
          />
        ) : (
          <ClientSection 
            title="Clientes Generales"
            subtitle="2 clientes con acceso de oyente"
            clients={generalClients}
            type="general"
          />
        )}
      </main>
    </>
  )
}
