import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  FlatList,
  Image,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { profileStyles as styles } from '../styles/styles';

// ✅ Redux
import { useSelector } from 'react-redux';

export default function ProfileScreen({ navigation }) {
  const [isWatchlist, setIsWatchlist] = useState(true);
  const [isLiked, setIsLiked] = useState(false);

  const { watchlist, liked } = useSelector(state => state.movies);


  useEffect(() => {
    const persistData = async () => {
      try {
        await AsyncStorage.setItem('user_watchlist', JSON.stringify(watchlist));
        await AsyncStorage.setItem('user_liked', JSON.stringify(liked));
      } catch (error) {
        console.log('Error saving lists:', error);
      }
    };
    persistData();
  }, [watchlist, liked]);

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('jwt_token');
      await AsyncStorage.removeItem('user_watchlist');
      await AsyncStorage.removeItem('user_liked');
      navigation.replace('Login');
    } catch (error) {
      console.log('Error during logout:', error);
    }
  };

  const onLogoutPress = () => {
    Alert.alert('Confirm Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', onPress: handleLogout, style: 'destructive' },
    ]);
  };

  const onLikedPress = () => {
    setIsLiked(true);
    setIsWatchlist(false);
  };

  const onWatchlistPress = () => {
    setIsLiked(false);
    setIsWatchlist(true);
  };

  // ✅ Render Movie Card
  const renderMovieCard = ({ item }) => (
    <TouchableOpacity
      style={styles.movieCard}
      onPress={() => navigation.navigate('MovieDetails', { movieId: item.id })}
    >
      <Image
        source={{
          uri: item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : 'https://via.placeholder.com/120x180.png?text=No+Image',
        }}
        style={styles.poster}
      />
      <Text style={styles.movieTitle} numberOfLines={1}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  const moviesToShow = isWatchlist ? watchlist : liked;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.watchText}>My Profile</Text>
        <TouchableOpacity onPress={onLogoutPress}>
          <MaterialCommunityIcons
            name="logout"
            size={30}
            color="grey"
            style={styles.logoutIcon}
          />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.moviesContainer}>
        <TouchableOpacity style={styles.button} onPress={onWatchlistPress}>
          <Text style={styles.text}>WatchList</Text>
          {isWatchlist ? <View style={styles.underline} /> : null}
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={onLikedPress}>
          <Text style={styles.text}>Liked</Text>
          {isLiked ? <View style={styles.underline} /> : null}
        </TouchableOpacity>
      </View>

      {/* List */}
      {moviesToShow.length === 0 ? (
        <Text style={styles.noText}>
          {isWatchlist ? 'No movies in Watchlist' : 'No movies liked yet'}
        </Text>
      ) : (
        <FlatList
          data={moviesToShow}
          keyExtractor={item => item.id.toString()}
          numColumns={3}
          contentContainerStyle={{ paddingTop: 20 }}
          renderItem={renderMovieCard}
        />
      )}
    </View>
  );
}


