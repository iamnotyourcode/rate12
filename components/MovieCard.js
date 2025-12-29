import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { getImageUrl } from '../services/tmdbService';
import { fetchMovieDetails, getGenres } from '../services/tmdbService';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = width * 0.9;
const CARD_HEIGHT = height * 0.7;

const MovieCard = ({ movie, onSwipeLeft, onSwipeRight }) => {
  const [movieDetails, setMovieDetails] = useState(null);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovieDetails();
  }, [movie]);

  const loadMovieDetails = async () => {
    try {
      setLoading(true);
      const [details, genreList] = await Promise.all([
        fetchMovieDetails(movie.id),
        getGenres(),
      ]);
      
      setMovieDetails(details);
      
      // Handle genres - movie details API returns genres as objects, discover API returns IDs
      let movieGenres = [];
      if (details.genres && Array.isArray(details.genres)) {
        // From movie details API - genres are objects with id and name
        movieGenres = details.genres.map(g => g.name);
      } else if (details.genre_ids && Array.isArray(details.genre_ids)) {
        // From discover API - genres are IDs, need to map to names
        const genreMap = genreList.reduce((acc, genre) => {
          acc[genre.id] = genre.name;
          return acc;
        }, {});
        movieGenres = details.genre_ids
          .map(id => genreMap[id])
          .filter(Boolean);
      } else if (movie.genre_ids && Array.isArray(movie.genre_ids)) {
        // Fallback to original movie object
        const genreMap = genreList.reduce((acc, genre) => {
          acc[genre.id] = genre.name;
          return acc;
        }, {});
        movieGenres = movie.genre_ids
          .map(id => genreMap[id])
          .filter(Boolean);
      }
      
      setGenres(movieGenres);
    } catch (error) {
      console.error('Error loading movie details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.card, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  const posterUrl = getImageUrl(movieDetails?.poster_path || movie.poster_path);
  const releaseDate = movieDetails?.release_date || movie.release_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : 'N/A';
  const description = movieDetails?.overview || movie.overview || 'No description available';
  const cast = movieDetails?.cast || [];

  return (
    <View style={styles.card}>
      {posterUrl ? (
        <Image source={{ uri: posterUrl }} style={styles.poster} />
      ) : (
        <View style={[styles.poster, styles.noPoster]}>
          <Text style={styles.noPosterText}>No Poster</Text>
        </View>
      )}
      
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.9)']}
        style={styles.gradient}
      >
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>{movieDetails?.title || movie.title}</Text>
          
          <View style={styles.metaRow}>
            <Text style={styles.year}>{year}</Text>
            {genres.length > 0 && (
              <Text style={styles.genres}>{genres.join(' • ')}</Text>
            )}
          </View>

          <Text style={styles.description}>{description}</Text>

          {cast.length > 0 && (
            <View style={styles.castSection}>
              <Text style={styles.castTitle}>Cast:</Text>
              <Text style={styles.cast}>
                {cast.map(actor => actor.name).join(', ')}
              </Text>
            </View>
          )}
        </ScrollView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    backgroundColor: '#1a1a1a',
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  poster: {
    width: '100%',
    height: '60%',
    resizeMode: 'cover',
  },
  noPoster: {
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noPosterText: {
    color: '#888',
    fontSize: 16,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  metaRow: {
    marginBottom: 15,
  },
  year: {
    fontSize: 18,
    color: '#ff6b6b',
    fontWeight: '600',
    marginBottom: 5,
  },
  genres: {
    fontSize: 14,
    color: '#ccc',
  },
  description: {
    fontSize: 15,
    color: '#e0e0e0',
    lineHeight: 22,
    marginBottom: 15,
  },
  castSection: {
    marginTop: 10,
  },
  castTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 5,
  },
  cast: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
  },
});

export default MovieCard;

