import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import SwipeableCardStack from '../components/SwipeableCardStack';
import { fetchMoviesByYear } from '../services/tmdbService';
import { getRatedMovieIds, cleanupDuplicates } from '../services/storageService';

const MovieSwipeScreen = ({ route, navigation }) => {
  const { year } = route.params;
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    // Clean up any existing duplicates on mount
    cleanupDuplicates();
    loadMovies();
  }, [year]);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const ratedIds = await getRatedMovieIds();
      const allMovies = await fetchMoviesByYear(year, page);
      
      // Filter out already rated movies
      const unratedMovies = allMovies.filter(movie => !ratedIds.includes(movie.id));
      
      if (unratedMovies.length === 0 && allMovies.length > 0) {
        // If all movies are rated, try next page
        const nextPageMovies = await fetchMoviesByYear(year, page + 1);
        const nextUnrated = nextPageMovies.filter(m => !ratedIds.includes(m.id));
        setMovies(nextUnrated);
        setPage(page + 1);
      } else {
        setMovies(unratedMovies);
      }
    } catch (error) {
      console.error('Error loading movies:', error);
      Alert.alert(
        'Error',
        'Failed to load movies. Please check your internet connection and API key.',
        [
          {
            text: 'Go Back',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } finally {
      setLoading(false);
    }
  };

  const loadMoreMovies = async () => {
    if (loadingMore) return;
    
    try {
      setLoadingMore(true);
      const ratedIds = await getRatedMovieIds();
      const nextPage = page + 1;
      const newMovies = await fetchMoviesByYear(year, nextPage);
      const unratedMovies = newMovies.filter(movie => !ratedIds.includes(movie.id));
      
      if (unratedMovies.length > 0) {
        setMovies(prev => [...prev, ...unratedMovies]);
        setPage(nextPage);
      }
    } catch (error) {
      console.error('Error loading more movies:', error);
    } finally {
      setLoadingMore(false);
    }
  };

  const handleSwipeComplete = (action, movie) => {
    // Remove the rated movie from the current movies array immediately
    // This ensures the next movie appears at the same index position
    setMovies(prevMovies => {
      const updated = prevMovies.filter(m => m.id !== movie.id);
      // Check if we need more movies (before filtering, so we use prevMovies.length)
      if (prevMovies.length <= 4) {
        loadMoreMovies();
      }
      return updated;
    });
  };

  const handleEmpty = () => {
    Alert.alert(
      'No More Movies',
      `You've rated all available movies for ${year}. Would you like to load more?`,
      [
        {
          text: 'Load More',
          onPress: loadMoreMovies,
        },
        {
          text: 'Change Year',
          onPress: () => navigation.navigate('YearSelection'),
          style: 'cancel',
        },
      ]
    );
  };

  if (loading) {
    return (
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.loadingText}>Loading movies...</Text>
        </View>
      </LinearGradient>
    );
  }

  if (movies.length === 0) {
    return (
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No movies available for {year}</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate('YearSelection')}
          >
            <Text style={styles.backButtonText}>Choose Another Year</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate('YearSelection')}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.yearText}>{year}</Text>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('Menu')}
        >
          <Text style={styles.menuButtonText}>☰</Text>
        </TouchableOpacity>
      </View>

      <SwipeableCardStack
        movies={movies}
        onSwipeComplete={handleSwipeComplete}
        onEmpty={handleEmpty}
      />

      <View style={styles.instructions}>
        <Text style={styles.instructionText}>← Swipe left to dislike</Text>
        <Text style={styles.instructionText}>Swipe right to like →</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    marginTop: 20,
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    color: '#fff',
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 30,
  },
  backButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
  },
  menuButton: {
    padding: 10,
  },
  menuButtonText: {
    color: '#fff',
    fontSize: 24,
  },
  yearText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 5,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 18,
  },
  instructions: {
    padding: 20,
    alignItems: 'center',
  },
  instructionText: {
    color: '#ccc',
    fontSize: 14,
    marginVertical: 2,
  },
});

export default MovieSwipeScreen;

