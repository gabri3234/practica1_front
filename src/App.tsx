import { useState, useEffect } from 'react';
import { CharacterList } from './components/CharacterList';
import { Loader } from './components/Loader';
import { Error } from './components/Error';
import type { Character, SwapiResponse } from './types/Character';
import './App.css';

function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nextUrl, setNextUrl] = useState<string | null>(null);

  const fetchCharacters = async (url: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(url);
      const data: SwapiResponse = await response.json();
      setCharacters(prev => [...prev, ...data.results]);
      setNextUrl(data.next);
      
    } catch (err: any) {
      setError(err.message || 'Error al cargar pjs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCharacters('https://swapi.dev/api/people/');
  }, []);

  return (
    <div className="app-container">
      <h1 className="titulo">Personajes de Star Wars</h1>

      {characters.length > 0 && <CharacterList characters={characters} />}

      {loading && <Loader />}
      {error && <Error message={error} />}

      {nextUrl && !loading && !error && (
        <button className="load-more-btn" onClick={() => fetchCharacters(nextUrl)}>
          Siguiente Página
        </button>
      )}
    </div>
  );
}

export default App;