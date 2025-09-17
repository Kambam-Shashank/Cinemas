import {
  View,
  Text,
  Image,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Share,
  FlatList,
  Dimensions,
  ScrollView,
  Linking,
  Alert,
} from "react-native";
import Toast from "react-native-toast-message";
import React, { useState } from "react";
import useFetch from "../hooks/useFetch";
import LinearGradient from "react-native-linear-gradient";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

import { useDispatch, useSelector } from "react-redux";
import {
  addToWatchlist,
  removeFromWatchlist,
  addToLiked,
  removeFromLiked,
} from "../redux/MovieSlice";
import { persistUserMovies } from "../redux/store";
import { movieStyles as styles } from "../styles/styles";
import { apiKey } from "../config/api";

export default function MovieDetailsScreen({ route, navigation }) {
  const movieId = route.params?.movieId;
  const [slice, setSlice] = useState(true);
  const [dislike, setDislike] = useState(false);

  const dispatch = useDispatch();
  const { watchlist, liked, userId } = useSelector((state) => state.movies);

  const { data, loading } = useFetch({
    apiUrl: `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}&language=en-US`,
  });

  const { data: recData, loading: recLoading } = useFetch({
    apiUrl: `https://api.themoviedb.org/3/movie/${movieId}/recommendations?api_key=${apiKey}&language=en-US`,
  });

  const { data: credits, loading: creditsLoading } = useFetch({
    apiUrl: `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${apiKey}&language=en-US`,
  });

  const { data: videoData } = useFetch({
    apiUrl: `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${apiKey}&language=en-US`,
  });

  const showFullText = () => setSlice(false);

  // ✅ Toggle Watchlist with persistence
  const toggleWatchlist = () => {
    if (watchlist.find((m) => m.id === data.id)) {
      dispatch(removeFromWatchlist(data));
      Toast.show({
        type: "success",
        text1: "Removed from Watchlist",
      });
    } else {
      dispatch(addToWatchlist(data));
      Toast.show({
        type: "success",
        text1: "Added to Watchlist",
      });
    }
    persistUserMovies(userId); 
  };

  // ✅ Open Trailer
  const openTrailer = () => {
    if (videoData?.results?.length > 0) {
      const trailer = videoData.results.find(
        (vid) => vid.site === "YouTube" && vid.type === "Trailer"
      );
      if (trailer) {
        const url = `https://www.youtube.com/watch?v=${trailer.key}`;
        Linking.openURL(url);
      } else {
        Alert.alert("No Trailer Found", "Sorry, no trailer available.");
      }
    } else {
      Alert.alert("No Trailer Found", "Sorry, no trailer available.");
    }
  };

  // ✅ Toggle Like with persistence
  const toggleLike = () => {
    if (liked.find((m) => m.id === data.id)) {
      dispatch(removeFromLiked(data));
    } else {
      dispatch(addToLiked(data));
      setDislike(false);
    }
    persistUserMovies(userId);
  };

  // ✅ Toggle Dislike (local only)
  const toggleDislike = () => {
    if (!dislike) {
      if (liked.find((m) => m.id === data.id)) {
        dispatch(removeFromLiked(data));
      }
      setDislike(true);
    } else {
      setDislike(false);
    }
    persistUserMovies(userId);
  };

  // ✅ Share movie
  const onShare = async () => {
    try {
      await Share.share({
        message: `Check out this movie: ${data.title}\nhttps://www.themoviedb.org/movie/${data.id}`,
      });
    } catch (error) {
      console.log("Error while sharing:", error.message);
    }
  };

  const screenWidth = Dimensions.get("window").width;
  const itemWidth = screenWidth / 2;

  return (
    <ScrollView style={styles.movieDetailsContainer}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate("Main")}
      >
        <Image
          style={styles.logo1Image}
          source={require("../assets/Logo.png")}
        />
      </TouchableOpacity>

      {/* Poster */}
      <ImageBackground
        style={styles.movieImage}
        source={{
          uri: `https://image.tmdb.org/t/p/w500${data.backdrop_path}`,
        }}
      >
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.8)"]}
          style={styles.gradientOverlay}
        />
      </ImageBackground>

      {loading ? (
        <Text style={styles.loadingText}>
          Loading...
        </Text>
      ) : (
        <View style={styles.comingSoonContainer}>
          {/* Title */}
          <Text style={styles.titleText}>{data.title}</Text>

          {/* Watch Now */}
          <TouchableOpacity
            style={styles.watchNowButton}
            onPress={() =>
              Toast.show({
                type: "info",
                text1: "🚧 Coming Soon",
                text2: "This feature will be implemented later.",
              })
            }
          >
            <MaterialCommunityIcons
              name="play-circle-outline"
              size={25}
              color="black"
            />
            <Text style={styles.watchNowText}>Watch Now</Text>
          </TouchableOpacity>
          <Toast />

          {/* Action Icons */}
          <View style={styles.iconContainer}>
            {/* Trailer */}
            <TouchableOpacity onPress={openTrailer} style={{ alignItems: "center" }}>
              <MaterialCommunityIcons
                name="animation-play-outline"
                size={30}
                color="white"
                style={{ marginTop: 10 }}
              />
              <Text style={styles.text}>Trailer</Text>
            </TouchableOpacity>

            {/* Watchlist */}
            <TouchableOpacity onPress={toggleWatchlist} style={{ alignItems: "center" }}>
              <MaterialCommunityIcons
                name={
                  watchlist.find((m) => m.id === data.id)
                    ? "bookmark"
                    : "bookmark-outline"
                }
                size={30}
                color="white"
                style={{ marginTop: 10 }}
              />
              <Text style={styles.text}>Watchlist</Text>
            </TouchableOpacity>

            {/* Like */}
            <TouchableOpacity onPress={toggleLike} style={{ alignItems: "center" }}>
              <MaterialCommunityIcons
                name={
                  liked.find((m) => m.id === data.id)
                    ? "thumb-up"
                    : "thumb-up-outline"
                }
                size={30}
                color="white"
                style={{ marginTop: 10 }}
              />
              <Text style={styles.text}>Like</Text>
            </TouchableOpacity>

            {/* Dislike */}
            <TouchableOpacity onPress={toggleDislike} style={{ alignItems: "center" }}>
              <MaterialCommunityIcons
                name={dislike ? "thumb-down" : "thumb-down-outline"}
                size={30}
                color="white"
                style={{ marginTop: 10 }}
              />
              <Text style={styles.text}>Dislike</Text>
            </TouchableOpacity>

            {/* Share */}
            <TouchableOpacity onPress={onShare} style={{ alignItems: "center" }}>
              <MaterialCommunityIcons
                name="share-outline"
                size={30}
                color="white"
                style={{ marginTop: 10 }}
              />
              <Text style={styles.text}>Share</Text>
            </TouchableOpacity>
          </View>

          {/* Overview */}
          <TouchableOpacity style={{ marginTop: 10 }} onPress={showFullText}>
            {slice ? (
              <Text style={styles.overview}>
                {data.overview?.slice(0, 100)}...{" "}
                <Text style={{ color: "grey" }}>Read More</Text>
              </Text>
            ) : (
              <Text style={styles.overview}>{data.overview}</Text>
            )}
          </TouchableOpacity>

          {/* Genres */}
          <View style={styles.genresConatiner}>
            {data.genres?.map((eachGenre) => (
              <Text key={eachGenre.id} style={styles.genresText}>
                {eachGenre.name}
              </Text>
            ))}
            <Text style={styles.imdbText}>
              IMDB {data.vote_average}
            </Text>
            <View style={{ flexDirection: "row" }}>
              <Text style={styles.dateText}>
                {data.release_date}
              </Text>
              <Text style={styles.timeText}>
                {data.runtime} min
              </Text>
            </View>
          </View>

          {/* Cast */}
          <View style={styles.castContainer}>
            <Text style={styles.castTitle}>Top Cast</Text>
            {creditsLoading ? (
              <Text style={{ color: "gray" }}>Loading cast...</Text>
            ) : (
              <FlatList
                data={credits?.cast?.slice(0, 10) || []}
                horizontal
                keyExtractor={(item) => item.id.toString()}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() =>
                      navigation.push("ActorDetails", { actorId: item.id })
                    }
                    style={styles.castItem}
                  >
                    <Image
                      source={{
                        uri: item.profile_path
                          ? `https://image.tmdb.org/t/p/w200${item.profile_path}`
                          : "https://via.placeholder.com/100x150.png?text=No+Image",
                      }}
                      style={styles.castImage}
                    />
                    <Text style={styles.castName} numberOfLines={1}>
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            )}
          </View>

          {/* Recommendations */}
          <View style={styles.recommendationsContainer}>
            <Text style={styles.recommendationsTitle}>You may also like</Text>
            {recLoading ? (
              <Text style={{ color: "gray" }}>Loading recommendations...</Text>
            ) : (
              <FlatList
                data={recData?.results?.slice(0, 10) || []}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() =>
                      navigation.push("MovieDetails", { movieId: item.id })
                    }
                  >
                    <View
                      style={[styles.recommendationItem, { width: itemWidth }]}
                    >
                      <Image
                        source={{
                          uri: item.poster_path
                            ? `https://image.tmdb.org/t/p/w200${item.poster_path}`
                            : "https://via.placeholder.com/120x180.png?text=No+Image",
                        }}
                        style={styles.recommendationImage}
                      />
                      <Text style={styles.recommendationText} numberOfLines={1}>
                        {item.title}
                      </Text>
                    </View>
                  </TouchableOpacity>
                )}
              />
            )}
          </View>
        </View>
      )}
    </ScrollView>
  );
}


