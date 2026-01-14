const API_KEY = '61116e83';
const BASE_URL = 'http://www.omdbapi.com/';

// Rechercher des films par titre
export const searchMovies = async (searchTerm) => {
  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${searchTerm}`);
    const data = await response.json();
    
    if (data.Response === 'False') {
      throw new Error(data.Error);
    }
    
    return data.Search || [];
  } catch (error) {
    console.error('Erreur lors de la recherche:', error);
    throw error;
  }
};

// Récupérer les détails d'un film par ID
export const getMovieDetails = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}`);
    const data = await response.json();
    
    if (data.Response === 'False') {
      throw new Error(data.Error);
    }
    
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des détails:', error);
    throw error;
  }
};