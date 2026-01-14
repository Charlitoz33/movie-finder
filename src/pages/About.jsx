import './About.css';

function About() {
  return (
    <div className="about">
      <h1 className="page-title">À propos de Movie Finder</h1>
      
      <div className="about-content">
        <section className="about-section">
          <h2>🎬 Le projet</h2>
          <p>
            Movie Finder est une application web développée en React qui permet de rechercher 
            des films et de gérer sa propre watchlist personnalisée.
          </p>
        </section>

        <section className="about-section">
          <h2>🛠️ Technologies utilisées</h2>
          <ul>
            <li><strong>React</strong> - Framework JavaScript</li>
            <li><strong>React Router</strong> - Navigation entre les pages</li>
            <li><strong>OMDb API</strong> - Base de données de films</li>
            <li><strong>LocalStorage</strong> - Sauvegarde de la watchlist</li>
            <li><strong>CSS</strong> - Styling personnalisé</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>✨ Fonctionnalités</h2>
          <ul>
            <li>Recherche de films par titre</li>
            <li>Affichage des détails complets (synopsis, acteurs, notes...)</li>
            <li>Ajout/suppression de films dans la watchlist</li>
            <li>Compteur de films dans la watchlist</li>
            <li>Sauvegarde locale des favoris</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>📚 API</h2>
          <p>
            Les données proviennent de l'<strong>OMDb API</strong> (Open Movie Database), 
            une API gratuite qui fournit des informations détaillées sur des milliers de films.
          </p>
          <a 
            href="http://www.omdbapi.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="api-link"
          >
            📖 Documentation OMDb API
          </a>
        </section>

        <section className="about-section">
          <h2>👨‍💻 Développement</h2>
          <p>
            Projet réalisé dans le cadre du cours Framework JS avec React.
          </p>
        </section>
      </div>
    </div>
  );
}

export default About;