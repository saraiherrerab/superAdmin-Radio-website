export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
              <circle cx="12" cy="12" r="3" fill="white"/>
            </svg>
          </div>
          <div>
            <h1>Panel de Administrador</h1>
            <p>Gestión de clientes</p>
          </div>
        </div>
        <button className="logout-btn">
          <span>→</span>
        </button>
      </div>
    </header>
  )
}
