import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../services/api';
import './Detail.css';

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  useEffect(() => {
    fetchMovieDetails();
    checkWatchlist();
  }, [id]);

  const fetchMovieDetails = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getMovieDetails(id);
      setMovie(data);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des détails');
    } finally {
      setLoading(false);
    }
  };

  const checkWatchlist = () => {
    const watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
    setIsInWatchlist(watchlist.some(item => item.imdbID === id));
  };

  const toggleWatchlist = () => {
    let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];

    if (isInWatchlist) {
      watchlist = watchlist.filter(item => item.imdbID !== id);
      setIsInWatchlist(false);
    } else {
      watchlist.push({
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Poster: movie.Poster
      });
      setIsInWatchlist(true);
    }

    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  };

  if (loading) return <div className="loading">Chargement...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!movie) return <div className="error">Film non trouvé</div>;

  return (
    <div className="detail">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Retour
      </button>

      <div className="detail-content">
        <div className="detail-poster">
          <img 
            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'} 
            alt={movie.Title}
          />
        </div>

        <div className="detail-info">
          <h1 className="detail-title">{movie.Title}</h1>
          <p className="detail-year">{movie.Year} • {movie.Runtime} • {movie.Rated}</p>
          
          <div className="detail-rating">
            ⭐ {movie.imdbRating}/10 ({movie.imdbVotes} votes)
          </div>

          <button 
            onClick={toggleWatchlist} 
            className={`watchlist-button ${isInWatchlist ? 'in-watchlist' : ''}`}
          >
            {isInWatchlist ? '✓ Dans ma watchlist' : '+ Ajouter à ma watchlist'}
          </button>

          <div className="detail-section">
            <h2>Synopsis</h2>
            <p>{movie.Plot}</p>
          </div>

          <div className="detail-section">
            <h2>Informations</h2>
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p><strong>Réalisateur:</strong> {movie.Director}</p>
            <p><strong>Acteurs:</strong> {movie.Actors}</p>
            <p><strong>Langue:</strong> {movie.Language}</p>
            <p><strong>Pays:</strong> {movie.Country}</p>
          </div>

          {movie.Awards !== 'N/A' && (
            <div className="detail-section">
              <h2>Récompenses</h2>
              <p>🏆 {movie.Awards}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Detail;