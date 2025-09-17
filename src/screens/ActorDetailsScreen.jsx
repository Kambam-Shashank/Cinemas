import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
} from "react-native";
import React from "react";
import LinearGradient from "react-native-linear-gradient";
import useFetch from "../hooks/useFetch";
import { actorStyles as styles } from "../styles/styles";
import {apiKey} from "../config/api"

export default function ActorDetailsScreen({ route, navigation }) {
  const actorId = route.params?.actorId;
  

  const { data: actor, loading } = useFetch({
    apiUrl: `https://api.themoviedb.org/3/person/${actorId}?api_key=${apiKey}&language=en-US`,
  });

  const { data: movies } = useFetch({
    apiUrl: `https://api.themoviedb.org/3/person/${actorId}/movie_credits?api_key=${apiKey}&language=en-US`,
  });

  if (loading) return <Text style={{ color: "white" }}>Loading...</Text>;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 60 }}>
      {/* Hero Section with Backdrop */}
      <ImageBackground
        source={{
          uri: actor.profile_path
            ? `https://image.tmdb.org/t/p/w500${actor.profile_path}`
            : "https://via.placeholder.com/300x400.png?text=No+Image",
        }}
        style={styles.heroImage}
        blurRadius={15}
      >
        <LinearGradient
          colors={["rgba(0,0,0,0.7)", "black"]}
          style={styles.gradientOverlay}
        >
          <Image
            source={{
              uri: actor.profile_path
                ? `https://image.tmdb.org/t/p/w300${actor.profile_path}`
                : "https://via.placeholder.com/200x300.png?text=No+Image",
            }}
            style={styles.actorImage}
          />
          <Text style={styles.actorName}>{actor.name}</Text>
          <Text style={styles.actorSubtitle}>
            {actor.known_for_department || "Actor"}
          </Text>
        </LinearGradient>
      </ImageBackground>

      {/* Bio */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Biography</Text>
        <Text style={styles.actorBio}>
          {actor.biography || "No biography available."}
        </Text>
      </View>

      {/* Known For */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Known For</Text>
        <FlatList
          data={movies?.cast?.slice(0, 12) || []}
          horizontal
          keyExtractor={(item) => item.id.toString()}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() =>
                navigation.push("MovieDetails", { movieId: item.id })
              }
              style={styles.movieCard}
            >
              <Image
                source={{
                  uri: item.poster_path
                    ? `https://image.tmdb.org/t/p/w200${item.poster_path}`
                    : "https://via.placeholder.com/120x180.png?text=No+Image",
                }}
                style={styles.movieImage}
              />
              <Text style={styles.movieTitle} numberOfLines={1}>
                {item.title}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </ScrollView>
  );
}

