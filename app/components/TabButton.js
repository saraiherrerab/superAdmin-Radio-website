export default function TabButton({ active, icon, label, onClick }) {
  const isGeneral = label === 'General'
  const activeClass = active ? (isGeneral ? 'active tab-general-active' : 'active') : ''
  
  return (
    <button 
      className={`tab-button ${activeClass}`}
      onClick={onClick}
    >
      {icon}
      <span>{label}</span>
    </button>
  )
}
