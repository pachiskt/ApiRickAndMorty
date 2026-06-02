import { useState } from 'react';

export default function SearchHeader({ onSearch, isSpanish }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(inputValue);
  };

  return (
    <form className="search-container" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search-input"
        placeholder={isSpanish ? "Busca por nombre (ej: Rick)..." : "Search by name (e.g., Rick)..."}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button type="submit" className="search-button">
        {isSpanish ? "BUSCAR" : "SEARCH"}
      </button>
    </form>
  );
}