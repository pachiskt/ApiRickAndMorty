import { useState, useEffect } from 'react';

// Diccionarios
const translateStatus = (status, isSpanish) => {
  if (!isSpanish) return status;
  const dic = { Alive: 'Vivo', Dead: 'Muerto', unknown: 'Desconocido' };
  return dic[status] || status;
};

// El traductor esta aca

const translateSpecies = (species, isSpanish) => {
  if (!isSpanish) return species;
  
  const dic = { 
    Human: 'Humano', 
    Alien: 'Alienígena', 
    Humanoid: 'Humanoide', 
    unknown: 'Desconocido', 
    'Mythological Creature': 'Criatura Mitológica',
    Animal: 'Animal', 
    Robot: 'Robot' 
  };
  
  return dic[species] || species;
};

const translateGender = (gender, isSpanish) => {
  if (!isSpanish) return gender;
  const dic = { Male: 'Masculino', Female: 'Femenino', Genderless: 'Sin género', unknown: 'Desconocido' };
  return dic[gender] || gender;
};

export default function CharacterDetail({ characterId, onBack, isSpanish }) {
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const response = await fetch(`https://rickandmortyapi.com/api/character/${characterId}`);
        const data = await response.json();
        setCharacter(data);
      } catch (error) {
        console.error("Error al cargar detalles:", error);
      }
    };

    fetchDetail();
  }, [characterId]);

  if (!character) return <p>{isSpanish ? "Cargando detalles..." : "Loading details..."}</p>;

  return (
    <div>
      <button className="back-button" onClick={onBack}>
        {isSpanish ? "← Volver a la lista" : "← Back to list"}
      </button>
      <div className="detail-container">
        <div className="detail-image-box">
          <img src={character.image} alt={character.name} />
        </div>
        <div className="detail-info-box">
          <h2>{character.name}</h2>
          <ul>
            <li><strong>{isSpanish ? "Estado:" : "Status:"}</strong> {translateStatus(character.status, isSpanish)}</li>
            <li><strong>{isSpanish ? "Especie:" : "Species:"}</strong> {translateSpecies(character.species, isSpanish)}</li>
            <li><strong>{isSpanish ? "Género:" : "Gender:"}</strong> {translateGender(character.gender, isSpanish)}</li>
            <li><strong>{isSpanish ? "Tipo:" : "Type:"}</strong> {character.type || (isSpanish ? '(n/a)' : '(none)')}</li>
            <li><strong>{isSpanish ? "Origen:" : "Origin:"}</strong> {character.origin.name}</li>
            <li><strong>{isSpanish ? "Ubicación actual:" : "Current Location:"}</strong> {character.location.name}</li>
            <li><strong>{isSpanish ? "Apariciones en episodios:" : "Episode appearances:"}</strong> {character.episode.length}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}