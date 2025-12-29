import AsyncStorage from '@react-native-async-storage/async-storage';

const LIKED_MOVIES_KEY = '@rate12:liked_movies';
const DISLIKED_MOVIES_KEY = '@rate12:disliked_movies';

/**
 * Get all liked movies
 * @returns {Promise<Array>} Array of liked movie IDs
 */
export const getLikedMovies = async () => {
  try {
    const data = await AsyncStorage.getItem(LIKED_MOVIES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting liked movies:', error);
    return [];
  }
};

/**
 * Get all disliked movies
 * @returns {Promise<Array>} Array of disliked movie IDs
 */
export const getDislikedMovies = async () => {
  try {
    const data = await AsyncStorage.getItem(DISLIKED_MOVIES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting disliked movies:', error);
    return [];
  }
};

/**
 * Add a movie to liked list (prevents duplicates)
 * @param {Object} movie - Movie object to add
 * @returns {Promise<void>}
 */
export const addLikedMovie = async (movie) => {
  try {
    const likedMovies = await getLikedMovies();
    // Check if movie is already in the list
    const exists = likedMovies.some(m => m.id === movie.id);
    if (!exists) {
      // Remove from disliked if it was there
      const dislikedMovies = await getDislikedMovies();
      const updatedDisliked = dislikedMovies.filter(m => m.id !== movie.id);
      await AsyncStorage.setItem(DISLIKED_MOVIES_KEY, JSON.stringify(updatedDisliked));
      
      // Add to liked
      const updatedMovies = [...likedMovies, movie];
      await AsyncStorage.setItem(LIKED_MOVIES_KEY, JSON.stringify(updatedMovies));
    }
  } catch (error) {
    console.error('Error adding liked movie:', error);
  }
};

/**
 * Add a movie to disliked list (prevents duplicates)
 * @param {Object} movie - Movie object to add
 * @returns {Promise<void>}
 */
export const addDislikedMovie = async (movie) => {
  try {
    const dislikedMovies = await getDislikedMovies();
    // Check if movie is already in the list
    const exists = dislikedMovies.some(m => m.id === movie.id);
    if (!exists) {
      // Remove from liked if it was there
      const likedMovies = await getLikedMovies();
      const updatedLiked = likedMovies.filter(m => m.id !== movie.id);
      await AsyncStorage.setItem(LIKED_MOVIES_KEY, JSON.stringify(updatedLiked));
      
      // Add to disliked
      const updatedMovies = [...dislikedMovies, movie];
      await AsyncStorage.setItem(DISLIKED_MOVIES_KEY, JSON.stringify(updatedMovies));
    }
  } catch (error) {
    console.error('Error adding disliked movie:', error);
  }
};

/**
 * Get all rated movie IDs (both liked and disliked)
 * @returns {Promise<Array<number>>} Array of movie IDs
 */
export const getRatedMovieIds = async () => {
  try {
    const [likedMovies, dislikedMovies] = await Promise.all([
      getLikedMovies(),
      getDislikedMovies(),
    ]);
    
    const allRatedIds = [
      ...likedMovies.map(m => m.id),
      ...dislikedMovies.map(m => m.id),
    ];
    
    return allRatedIds;
  } catch (error) {
    console.error('Error getting rated movie IDs:', error);
    return [];
  }
};

/**
 * Check if a movie has been rated
 * @param {number} movieId - Movie ID to check
 * @returns {Promise<boolean>} True if movie has been rated
 */
export const isMovieRated = async (movieId) => {
  try {
    const ratedIds = await getRatedMovieIds();
    return ratedIds.includes(movieId);
  } catch (error) {
    console.error('Error checking if movie is rated:', error);
    return false;
  }
};

/**
 * Clean up duplicate entries in storage (utility function)
 * @returns {Promise<void>}
 */
export const cleanupDuplicates = async () => {
  try {
    const [likedMovies, dislikedMovies] = await Promise.all([
      getLikedMovies(),
      getDislikedMovies(),
    ]);
    
    // Remove duplicates based on movie ID
    const uniqueLiked = likedMovies.filter((movie, index, self) =>
      index === self.findIndex(m => m.id === movie.id)
    );
    
    const uniqueDisliked = dislikedMovies.filter((movie, index, self) =>
      index === self.findIndex(m => m.id === movie.id)
    );
    
    // Remove movies that are in both lists (keep only in liked)
    const likedIds = new Set(uniqueLiked.map(m => m.id));
    const finalDisliked = uniqueDisliked.filter(m => !likedIds.has(m.id));
    
    await AsyncStorage.setItem(LIKED_MOVIES_KEY, JSON.stringify(uniqueLiked));
    await AsyncStorage.setItem(DISLIKED_MOVIES_KEY, JSON.stringify(finalDisliked));
  } catch (error) {
    console.error('Error cleaning up duplicates:', error);
  }
};

/**
 * Clear all stored ratings (liked and disliked movies)
 * @returns {Promise<void>}
 */
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([LIKED_MOVIES_KEY, DISLIKED_MOVIES_KEY]);
  } catch (error) {
    console.error('Error clearing all data:', error);
    throw error;
  }
};

