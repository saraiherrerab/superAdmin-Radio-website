'use client'
import { useState } from 'react'
import Header from './components/Header'
import StatsCard from './components/StatsCard'
import TabButton from './components/TabButton'
import SearchBar from './components/SearchBar'
import ClientSection from './components/ClientSection'

export default function Home() {
  const [activeTab, setActiveTab] = useState('premium')

  const premiumClients = [
    {
      id: 1,
      name: 'Radio Estrella',
      station: 'Estrella FM',
      email: 'estrella@radio.com',
      active: true
    },
    {
      id: 2,
      name: 'Radio Nueva',
      station: 'Nueva FM 88.3',
      email: 'nueva@radio.com',
      active: true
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

        <SearchBar placeholder="Buscar en clientes premium..." />

        <ClientSection 
          title="Clientes Premium"
          subtitle="2 clientes con acceso completo"
          clients={premiumClients}
        />
      </main>
    </>
  )
}
