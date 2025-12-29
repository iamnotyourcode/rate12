import { TMDB_API_KEY, TMDB_BASE_URL, TMDB_IMAGE_BASE_URL } from '../config/api';

/**
 * Fetch movies by year from TMDB API
 * @param {number} year - The year to fetch movies from
 * @param {number} page - Page number for pagination
 * @returns {Promise<Array>} Array of movie objects
 */
export const fetchMoviesByYear = async (year, page = 1) => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&primary_release_year=${year}&sort_by=popularity.desc&page=${page}`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching movies:', error);
    throw error;
  }
};

/**
 * Fetch movie details including cast
 * @param {number} movieId - The TMDB movie ID
 * @returns {Promise<Object>} Movie details object
 */
export const fetchMovieDetails = async (movieId) => {
  try {
    const [movieResponse, creditsResponse] = await Promise.all([
      fetch(`${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}`),
      fetch(`${TMDB_BASE_URL}/movie/${movieId}/credits?api_key=${TMDB_API_KEY}`)
    ]);

    if (!movieResponse.ok || !creditsResponse.ok) {
      throw new Error('Failed to fetch movie details');
    }

    const movie = await movieResponse.json();
    const credits = await creditsResponse.json();

    return {
      ...movie,
      cast: credits.cast?.slice(0, 5) || [], // Get top 5 cast members
    };
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
};

/**
 * Get full image URL from TMDB path
 * @param {string} path - Image path from TMDB
 * @returns {string} Full image URL
 */
export const getImageUrl = (path) => {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}${path}`;
};

/**
 * Get genre names from genre IDs
 * @param {Array<number>} genreIds - Array of genre IDs
 * @returns {Promise<Array<string>>} Array of genre names
 */
export const getGenres = async () => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}`
    );
    const data = await response.json();
    return data.genres || [];
  } catch (error) {
    console.error('Error fetching genres:', error);
    return [];
  }
};

