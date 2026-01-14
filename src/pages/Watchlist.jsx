import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Watchlist.css';

function Watchlist() {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    loadWatchlist();
  }, []);

  const loadWatchlist = () => {
    const saved = JSON.parse(localStorage.getItem('watchlist')) || [];
    setWatchlist(saved);
  };

  const removeFromWatchlist = (imdbID) => {
    const updated = watchlist.filter(movie => movie.imdbID !== imdbID);
    setWatchlist(updated);
    localStorage.setItem('watchlist', JSON.stringify(updated));
  };

  const clearWatchlist = () => {
    if (window.confirm('Êtes-vous sûr de vouloir vider toute votre watchlist ?')) {
      setWatchlist([]);
      localStorage.removeItem('watchlist');
    }
  };

  return (
    <div className="watchlist">
      <div className="watchlist-header">
        <h1 className="page-title">📋 Ma Watchlist</h1>
        <div className="watchlist-counter">
          {watchlist.length} film{watchlist.length > 1 ? 's' : ''}
        </div>
      </div>

      {watchlist.length > 0 && (
        <button onClick={clearWatchlist} className="clear-button">
          🗑️ Vider la watchlist
        </button>
      )}

      {watchlist.length === 0 ? (
        <div className="empty-watchlist">
          <p>Votre watchlist est vide</p>
          <Link to="/" className="button button-primary">
            Découvrir des films
          </Link>
        </div>
      ) : (
        <div className="watchlist-grid">
          {watchlist.map((movie) => (
            <div key={movie.imdbID} className="watchlist-card">
              <img 
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'} 
                alt={movie.Title}
                className="watchlist-poster"
              />
              <div className="watchlist-info">
                <h3 className="watchlist-title">{movie.Title}</h3>
                <p className="watchlist-year">{movie.Year}</p>
                <div className="watchlist-actions">
                  <Link to={`/movie/${movie.imdbID}`} className="button button-primary">
                    Voir détails
                  </Link>
                  <button 
                    onClick={() => removeFromWatchlist(movie.imdbID)}
                    className="button button-secondary"
                  >
                    Retirer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Watchlist;