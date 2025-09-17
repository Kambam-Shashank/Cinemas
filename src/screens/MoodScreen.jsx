import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  ActivityIndicator,
} from "react-native";
import useFetch from "../hooks/useFetch";
import { moodStyles as styles } from "../styles/styles";
import { apiKey } from "../config/api";

export default function MoodScreen({ navigation }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [url, setUrl] = useState(null);

  const moods = {
    Chill: { genres: [35, 18] },
    Excited: { genres: [28, 12] },
    Romantic: { genres: [10749] },
    Scary: { genres: [27, 53] },
  };

  const { data, loading } = useFetch({ apiUrl: url });

  useEffect(() => {
    if (selectedMood) {
      const moodGenres = moods[selectedMood].genres.join(",");
      setUrl(
        `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${moodGenres}&language=en-US&sort_by=popularity.desc`
      );
    } else {
      setUrl(null);
    }
  }, [selectedMood]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎭 Mood Picks</Text>
      <View style={styles.moodRow}>
        {Object.keys(moods).map((mood) => (
          <TouchableOpacity
            key={mood}
            style={[
              styles.moodButton,
              selectedMood === mood && styles.moodButtonActive,
            ]}
            onPress={() =>
              setSelectedMood(selectedMood === mood ? null : mood)
            }
          >
            <Text style={styles.moodText}>{mood}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#E50914" style={{ marginTop: 20 }} />
      ) : selectedMood ? (
        <FlatList
          data={data?.results || []}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{paddingBottom:60}}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.movieCard}
              onPress={() =>
                navigation.navigate("MovieDetails", { movieId: item.id })
              }
            >
              <Image
                source={{
                  uri: item.poster_path
                    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                    : "https://via.placeholder.com/150",
                }}
                style={styles.poster}
              />
              <Text style={styles.movieTitle} numberOfLines={2}>
                {item.title}
              </Text>
            </TouchableOpacity>
          )}
        />
      ) : (
        <Text style={styles.placeholderText}>
          Select a mood to see movie suggestions 🎬
        </Text>
      )}
    </View>
  );
}

