import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  PanResponder,
  Dimensions,
  Alert,
} from 'react-native';
import MovieCard from './MovieCard';
import { addLikedMovie, addDislikedMovie } from '../services/storageService';

const { width } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.3;
const SWIPE_OUT_DURATION = 250;

const SwipeableCardStack = ({ movies, onSwipeComplete, onEmpty }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isSwipingRef = useRef(false);
  const currentIndexRef = useRef(0);
  const moviesRef = useRef(movies);
  const onSwipeCompleteRef = useRef(onSwipeComplete);
  const position = useRef(new Animated.ValueXY()).current;
  const opacity = useRef(new Animated.Value(1)).current;
  
  // Keep refs in sync
  useEffect(() => {
    currentIndexRef.current = currentIndex;
    moviesRef.current = movies;
    onSwipeCompleteRef.current = onSwipeComplete;
  }, [currentIndex, movies, onSwipeComplete]);
  
  const currentMovie = movies[currentIndex] || null;

  // Reset when movies change or index changes
  useEffect(() => {
    if (movies.length > 0) {
      if (currentIndex >= movies.length) {
        setCurrentIndex(0);
      }
    }
    
    // Reset animation values
    position.setValue({ x: 0, y: 0 });
    opacity.setValue(1);
    isSwipingRef.current = false;
  }, [currentIndex, movies.length]);
  
  useEffect(() => {
    if (movies.length === 0 || currentIndex >= movies.length) {
      onEmpty();
    }
  }, [currentIndex, movies.length, onEmpty]);

  const handleSwipe = useRef((direction) => {
    const idx = currentIndexRef.current;
    const movie = moviesRef.current[idx];
    if (!movie || isSwipingRef.current) return;
    
    isSwipingRef.current = true;
    const movieToSave = movie;

    (async () => {
      try {
        if (direction === 'right') {
          await addLikedMovie(movieToSave);
          onSwipeCompleteRef.current('liked', movieToSave);
        } else {
          await addDislikedMovie(movieToSave);
          onSwipeCompleteRef.current('disliked', movieToSave);
        }
        
        Animated.parallel([
          Animated.timing(position, {
            toValue: { x: direction === 'right' ? width + 100 : -width - 100, y: 0 },
            duration: SWIPE_OUT_DURATION,
            useNativeDriver: false,
          }),
          Animated.timing(opacity, {
            toValue: 0,
            duration: SWIPE_OUT_DURATION,
            useNativeDriver: false,
          }),
        ]).start(() => {
          isSwipingRef.current = false;
          position.setValue({ x: 0, y: 0 });
          opacity.setValue(1);
        });
      } catch (error) {
        console.error(`Error saving ${direction === 'right' ? 'liked' : 'disliked'} movie:`, error);
        Alert.alert('Error', 'Failed to save your rating');
        isSwipingRef.current = false;
      }
    })();
  }).current;

  const panResponder = useMemo(() => {
    return PanResponder.create({
      onStartShouldSetPanResponder: () => {
        return !isSwipingRef.current && moviesRef.current.length > 0 && currentIndexRef.current < moviesRef.current.length;
      },
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        if (isSwipingRef.current) return false;
        const absDx = Math.abs(gestureState.dx);
        const absDy = Math.abs(gestureState.dy);
        return absDx > absDy && absDx > 10;
      },
      onPanResponderMove: (evt, gestureState) => {
        if (isSwipingRef.current) return;
        position.setValue({ x: gestureState.dx, y: 0 });
      },
      onPanResponderRelease: (evt, gestureState) => {
        if (isSwipingRef.current) return;
        
        const { dx, dy } = gestureState;
        const absDx = Math.abs(dx);
        const absDy = Math.abs(dy);

        if (absDx > absDy && absDx > SWIPE_THRESHOLD) {
          if (dx > 0) {
            handleSwipe('right');
          } else {
            handleSwipe('left');
          }
        } else {
          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        }
      },
    });
  }, []);

  const getCardStyle = () => {
    const rotate = position.x.interpolate({
      inputRange: [-width, 0, width],
      outputRange: ['-10deg', '0deg', '10deg'],
      extrapolate: 'clamp',
    });

    return {
      transform: [
        { translateX: position.x },
        { translateY: position.y },
        { rotate },
      ],
      opacity,
    };
  };

  if (!currentMovie) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Animated.View
        key={currentMovie?.id || currentIndex}
        style={[styles.cardWrapper, getCardStyle()]}
        {...panResponder.panHandlers}
      >
        <MovieCard movie={currentMovie} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardWrapper: {
    width: '100%',
    alignItems: 'center',
  },
});

export default SwipeableCardStack;
