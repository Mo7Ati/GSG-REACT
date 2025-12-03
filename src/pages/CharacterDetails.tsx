import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: {
    name: string;
  };
  location: {
    name: string;
  };
  image: string;
  episode: string[];
}

interface Episode {
  id: number;
  name: string;
  episode: string;
  air_date: string;
}

function CharacterDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [character, setCharacter] = useState<Character | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchCharacterDetails(parseInt(id));
    }
  }, [id]);

  const fetchCharacterDetails = async (characterId: number) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://rickandmortyapi.com/api/character/${characterId}`
      );
      const data: Character = await response.json();
      setCharacter(data);

      if (data.episode && data.episode.length > 0) {
        const episodeIds = data.episode.map((url) => {
          const parts = url.split('/');
          return parts[parts.length - 1];
        });
        const episodeResponse = await fetch(
          `https://rickandmortyapi.com/api/episode/${episodeIds.join(',')}`
        );
        const episodeData = await episodeResponse.json();
        setEpisodes(Array.isArray(episodeData) ? episodeData : [episodeData]);
      }
    } catch (error) {
      console.error('Error fetching character details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!character) {
    return <div className="error">Character not found</div>;
  }

  return (
    <div className="character-details">
      <button onClick={() => navigate('/')} className="back-button">
        ← Back to Characters
      </button>
      <div className="character-info">
        <img src={character.image} alt={character.name} className="character-image" />
        <div className="character-details-info">
          <h1>{character.name}</h1>
          <div className="info-section">
            <p><strong>Status:</strong> {character.status}</p>
            <p><strong>Species:</strong> {character.species}</p>
            {character.type && <p><strong>Type:</strong> {character.type}</p>}
            <p><strong>Gender:</strong> {character.gender}</p>
            <p><strong>Origin:</strong> {character.origin.name}</p>
            <p><strong>Location:</strong> {character.location.name}</p>
          </div>
        </div>
      </div>
      <div className="episodes-section">
        <h2>Episodes ({episodes.length})</h2>
        <div className="episodes-list">
          {episodes.map((episode) => (
            <div key={episode.id} className="episode-card">
              <h3>{episode.name}</h3>
              <p>{episode.episode}</p>
              <p className="air-date">Air Date: {episode.air_date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CharacterDetails;

