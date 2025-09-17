import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Image,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import useFetch from '../hooks/useFetch';
import { searchStyles as styles } from '../styles/styles';
import { apiKey } from '../config/api';

export default function SearchScreen({ navigation }) {
  const [movieName, setMovieName] = useState('');
  const [url, setUrl] = useState(null);
  const [selectedGenre, setSelectedGenre] = useState(null);


  const { data, loading } = useFetch({ apiUrl: url });

  const genres = [
    { id: 28, name: 'Action' },
    { id: 16, name: 'Animation' },
    { id: 35, name: 'Comedy' },
    { id: 99, name: 'Documentary' },
    { id: 18, name: 'Drama' },
    { id: 14, name: 'Fantasy' },
  ];

  useEffect(() => {
    if (movieName.trim().length > 0) {
      const encoded = encodeURIComponent(movieName);
      setUrl(
        `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encoded}&language=en-US`,
      );
      setSelectedGenre(null);
    } else if (selectedGenre) {
      setUrl(
        `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${selectedGenre.id}&language=en-US`,
      );
    } else {
      setUrl(null);
    }
  }, [movieName, selectedGenre]);

  const onProfileButtonPress = () => {
    navigation.navigate("Profile")
  }

  const renderDefault = () => (
    <View>
      <Text style={styles.genresText}>Genres</Text>
      <View style={styles.genContainer}>
        {genres.map(genre => (
          <TouchableOpacity
            key={genre.id}
            style={[
              styles.genreButton,
              selectedGenre?.id === genre.id && styles.genreButtonActive,
            ]}
            onPress={() => {
              setSelectedGenre(genre);
              setMovieName('');
            }}
          >
            <Text style={styles.genreText}>{genre.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.searchText}>Search</Text>
        <TouchableOpacity onPress={onProfileButtonPress}>
          <MaterialCommunityIcons
            name="account-circle"
            size={40}
            color="white"
          />
        </TouchableOpacity>
      </View>

      {/* Search bar */}
      <View>
        <MaterialCommunityIcons
          name="magnify"
          size={25}
          color="white"
          style={styles.searchIcon}
        />
        <TextInput
          placeholder="Search by title"
          placeholderTextColor="white"
          style={styles.search}
          value={movieName}
          onChangeText={setMovieName}
        />
      </View>

      {/* Selected Genre Chip */}
      {selectedGenre && (
        <View style={styles.selectedGenreContainer}>
          <Text style={styles.selectedGenreText}>
            Selected: {selectedGenre.name}
          </Text>
          <TouchableOpacity onPress={() => setSelectedGenre(null)}>
            <MaterialCommunityIcons
              name="close-circle"
              size={22}
              color="white"
            />
          </TouchableOpacity>
        </View>
      )}

      {/* Loader */}
      {loading ? (
        <ActivityIndicator size="large" color="red" style={{ marginTop: 20 }} />
      ) : movieName.length > 0 || selectedGenre ? (
        <FlatList
          data={data?.results || []}
          keyExtractor={item => item.id.toString()}
          numColumns={selectedGenre ? 2 : 1}
          contentContainerStyle={{ paddingBottom: 60 }}
          columnWrapperStyle={
            selectedGenre ? { justifyContent: 'space-between' } : null
          }
          renderItem={({ item }) =>
            selectedGenre ? (
              <TouchableOpacity
                style={styles.movieCard}
                onPress={() =>
                  navigation.navigate('MovieDetails', { movieId: item.id })
                }
              >
                <Image
                  source={{
                    uri: item.poster_path
                      ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                      : 'https://via.placeholder.com/150',
                  }}
                  style={styles.poster}
                  resizeMode="cover"
                />
                <Text style={styles.movieTitle} numberOfLines={2}>
                  {item.title}
                </Text>
              </TouchableOpacity>
            ) : (
              // Text only list
              <TouchableOpacity
                style={styles.listItem}
                onPress={() =>
                  navigation.navigate('MovieDetails', { movieId: item.id })
                }
              >
                <Text style={styles.listText}>{item.title}</Text>
              </TouchableOpacity>
            )
          }
          ListEmptyComponent={
            <Text style={styles.noResultsText}>
              No results found
            </Text>
          }
        />
      ) : (
        renderDefault()
      )}
    </View>
  );
}

