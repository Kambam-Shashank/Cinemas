import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { supriseMeStyles as styles } from '../styles/styles';
import RNShake from 'react-native-shake';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { apiKey } from '../config/api';

export default function SurpriseMeScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const categories = [
    { id: 28, name: 'Action' },
    { id: 10749, name: 'Romance' },
    { id: 53, name: 'Thriller' },
    { id: 27, name: 'Horror' },
    { id: 35, name: 'Comedy' },
  ];

  const fetchRandomMovies = async () => {
    try {
      setLoading(true);
      let results = [];

      for (const genre of categories) {
        const response = await fetch(
          `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${genre.id}&language=en-US`,
        );
        const json = await response.json();
        if (json.results && json.results.length > 0) {
          const randomMovie =
            json.results[Math.floor(Math.random() * json.results.length)];
          results.push({ ...randomMovie, category: genre.name });
        }
      }

      setMovies(results);
    } catch (error) {
      console.error('Error fetching surprise movies:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const subscription = RNShake.addListener(() => {
      fetchRandomMovies();
    });

    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      {loading ? (
        <>
          <ActivityIndicator size="large" color="#E50914" />
          <Text style={styles.text}>Fetching your surprise picks...</Text>
        </>
      ) : movies.length === 0 ? (
        <>
          <Text style={styles.title}>🎲 Surprise Me</Text>
          <Text style={styles.text}>
            Shake your phone to reveal random picks from Action, Romance,
            Thriller, Horror, Comedy...
          </Text>
        </>
      ) : (
        <>
          <FlatList
            data={movies}
            keyExtractor={item => item.id.toString()}
            contentContainerStyle={{ paddingBottom: 80 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.movieCard}
                onPress={() =>
                  navigation.navigate('MovieDetails', { movieId: item.id })
                }
              >
                <ImageBackground
                  source={{
                    uri: item.poster_path
                      ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                      : 'https://via.placeholder.com/150',
                  }}
                  style={styles.poster}
                  imageStyle={{ borderRadius: 12 }}
                >
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.9)']}
                    style={styles.gradient}
                  />
                  <View style={styles.infoContainer}>
                    <Text style={styles.movieTitle} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={styles.categoryText}>{item.category}</Text>
                    <View style={styles.metaRow}>
                      <Icon name="star" size={16} color="#FFD700" />
                      <Text style={styles.rating}>
                        {item.vote_average?.toFixed(1) || 'N/A'}
                      </Text>
                      <Text style={styles.year}>
                        {item.release_date
                          ? item.release_date.split('-')[0]
                          : '----'}
                      </Text>
                    </View>
                  </View>
                </ImageBackground>
              </TouchableOpacity>
            )}
          />
          {/* Shake Again Button */}
          <TouchableOpacity
            style={styles.shakeButton}
            onPress={fetchRandomMovies}
          >
            <Icon name="refresh" size={22} color="white" />
            <Text style={styles.shakeText}>Shake Again</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

