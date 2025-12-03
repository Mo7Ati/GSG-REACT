import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  image: string;
  location: {
    name: string;
  };
}

interface ApiResponse {
  results: Character[];
  info: {
    pages: number;
  };
}

function Characters() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get('search') || '';
  const isInitialMount = useRef(true);

  useEffect(() => {
    const urlSearch = searchParams.get('search') || '';
    
    if (isInitialMount.current) {
      if (urlSearch) {
        searchCharacters(urlSearch);
      } else {
        fetchCharacters();
      }
      isInitialMount.current = false;
      return;
    }

    const timeoutId = setTimeout(() => {
      if (urlSearch) {
        searchCharacters(urlSearch);
      } else {
        fetchCharacters();
      }
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [searchParams]);

  const handleSearchChange = (value: string) => {
    if (value) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  };

  const fetchCharacters = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://rickandmortyapi.com/api/character');
      const data: ApiResponse = await response.json();
      setCharacters(data.results);
    } catch (error) {
      console.error('Error fetching characters:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchCharacters = async (name: string) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://rickandmortyapi.com/api/character/?name=${encodeURIComponent(name)}`
      );
      const data: ApiResponse = await response.json();
      setCharacters(data.results || []);
    } catch (error) {
      console.error('Error searching characters:', error);
      setCharacters([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCharacterClick = (id: number) => {
    navigate(`/character/${id}`);
  };

  return (
    <div className="characters-page">
      <h1>Rick and Morty Characters</h1>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search characters by name..."
          value={searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="search-input"
        />
      </div>
      {loading ? (
        <div className="loading">Loading...</div>
      ) : characters.length === 0 ? (
        <div className="no-results">No characters found</div>
      ) : (
        <div className="characters-grid">
          {characters.map((character) => (
            <div
              key={character.id}
              className="character-card"
              onClick={() => handleCharacterClick(character.id)}
            >
              <img src={character.image} alt={character.name} />
              <h3>{character.name}</h3>
              <p>
                {character.status} - {character.species}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Characters;

