export default function SearchBar({ placeholder }) {
  return (
    <div className="search-bar">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="8" stroke="#999" strokeWidth="2"/>
        <path d="M21 21l-4.35-4.35" stroke="#999" strokeWidth="2"/>
      </svg>
      <input type="text" placeholder={placeholder} />
    </div>
  )
}
