import { Link } from 'react-router-dom';
import './MovieCard.css';

function MovieCard({ movie }) {
  const posterUrl = movie.Poster !== 'N/A' 
    ? movie.Poster 
    : 'https://via.placeholder.com/300x450?text=No+Image';

  return (
    <div className="movie-card">
      <img 
        src={posterUrl} 
        alt={movie.Title} 
        className="movie-poster"
      />
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
        <Link to={`/movie/${movie.imdbID}`} className="button button-primary">
          Voir détails
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;