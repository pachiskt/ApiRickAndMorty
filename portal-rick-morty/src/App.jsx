import { useState } from 'react';
import SearchHeader from './components/SearchHeader';
import CharacterGrid from './components/CharacterGrid';
import CharacterDetail from './components/CharacterDetail';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCharacterId, setSelectedCharacterId] = useState(null);
  const [isSpanish, setIsSpanish] = useState(true); // Estado para el idioma

  const handleSearch = (term) => {
    setSearchTerm(term);
    setSelectedCharacterId(null); 
  };

  const toggleLanguage = () => {
    setIsSpanish(!isSpanish);
  };

  return (
    <div className="app-container">
      <header className="top-bar">
        <h1>{isSpanish ? 'Rick and Morty - Portal de Personajes' : 'Rick and Morty - Character Portal'}</h1>
        <button className="lang-switch" onClick={toggleLanguage}>
          {isSpanish ? 'IDIOMA: ESPAÑOL' : 'LANGUAGE: ENGLISH'}
        </button>
      </header>
      
      <SearchHeader onSearch={handleSearch} isSpanish={isSpanish} />

      {selectedCharacterId ? (
        <CharacterDetail 
          characterId={selectedCharacterId} 
          onBack={() => setSelectedCharacterId(null)} 
          isSpanish={isSpanish}
        />
      ) : (
        <CharacterGrid 
          searchTerm={searchTerm} 
          onSelectCharacter={setSelectedCharacterId} 
          isSpanish={isSpanish}
        />
      )}
    </div>
  );
}

export default App;