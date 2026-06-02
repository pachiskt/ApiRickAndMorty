import { useState, useEffect } from 'react';

export default function CharacterGrid({ searchTerm, onSelectCharacter, isSpanish }) {
  const [characters, setCharacters] = useState([]);
  const [info, setInfo] = useState({}); // Guarda datos de paginación de la API
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1); // Controla la página actual

  // Si el usuario busca una nueva palabra, regresamos a la página 1
  useEffect(() => {
    setPage(1);
  }, [searchTerm]);

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      try {
        // Ahora la URL incluye el parámetro ?page=
        const url = searchTerm 
          ? `https://rickandmortyapi.com/api/character/?page=${page}&name=${searchTerm}`
          : `https://rickandmortyapi.com/api/character/?page=${page}`;
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.results) {
          setCharacters(data.results);
          setInfo(data.info); // Guardamos la info (cuántas páginas hay, next, prev)
        } else {
          setCharacters([]);
          setInfo({});
        }
      } catch (error) {
        console.error("Error al cargar la API:", error);
      }
      setLoading(false);
    };

    fetchCharacters();
  }, [searchTerm, page]); // Se ejecuta de nuevo si cambia la búsqueda O la página

  if (loading) return <p>{isSpanish ? "Cargando personajes..." : "Loading characters..."}</p>;
  if (characters.length === 0) return <p>{isSpanish ? "No se encontraron resultados." : "No results found."}</p>;

  return (
    <div>
      <div className="grid-container">
        {characters.map((char) => (
          <div key={char.id} className="character-card" onClick={() => onSelectCharacter(char.id)}>
            <img src={char.image} alt={char.name} />
            <h3>{char.name}</h3>
          </div>
        ))}
      </div>

      {/* Controles de Paginación */}
      <div className="pagination-container">
        <button 
          className="page-button" 
          disabled={!info.prev} 
          onClick={() => setPage(page - 1)}
        >
          {isSpanish ? "← Anterior" : "← Previous"}
        </button>
        
        <span className="page-info">
          {isSpanish ? `Página ${page} de ${info.pages}` : `Page ${page} of ${info.pages}`}
        </span>

        <button 
          className="page-button" 
          disabled={!info.next} 
          onClick={() => setPage(page + 1)}
        >
          {isSpanish ? "Siguiente →" : "Next →"}
        </button>
      </div>
    </div>
  );
}