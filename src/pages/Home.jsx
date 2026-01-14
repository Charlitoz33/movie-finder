import { useState, useEffect } from 'react';
import { searchMovies } from '../services/api';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import './Home.css';

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Recherche initiale au chargement
  useEffect(() => {
    handleSearch('batman');
  }, []);

  const handleSearch = async (searchTerm) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const results = await searchMovies(searchTerm);
      setMovies(results);
    } catch (err) {
      setError(err.message || 'Une erreur est survenue lors de la recherche');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <h1 className="page-title">🎬 Recherchez vos films préférés</h1>
      
      <SearchBar onSearch={handleSearch} />

      {loading && <div className="loading">Chargement...</div>}
      
      {error && <div className="error">{error}</div>}

      {!loading && hasSearched && movies.length === 0 && !error && (
        <p className="no-results">Aucun film trouvé. Essayez une autre recherche.</p>
      )}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;