import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🎬 Movie Finder
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/" className="navbar-link">
              Accueil
            </Link>
          </li>
          <li>
            <Link to="/watchlist" className="navbar-link">
              Ma Watchlist
            </Link>
          </li>
          <li>
            <Link to="/about" className="navbar-link">
              À propos
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;