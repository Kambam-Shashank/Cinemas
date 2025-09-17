import React from "react";
import {
  View,
  Image,
  SectionList,
  FlatList,
  Text,
  TouchableOpacity,
} from "react-native";
import useFetch from "../hooks/useFetch";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import { homeStyles as styles } from "../styles/styles";
import { apiKey } from "../config/api";

export default function HomeScreen({ navigation }) {
  const { data: popularData, loading: popularLoading } = useFetch({
    apiUrl: `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`,
  });

  const { data: topRatedData, loading: topRatedLoading } = useFetch({
    apiUrl: `https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}`,
  });

  const { data: upcomingData, loading: upcomingLoading } = useFetch({
    apiUrl: `https://api.themoviedb.org/3/movie/upcoming?api_key=${apiKey}`,
  });

  // 🔹 Section data for SectionList
  const sections = [
    {
      title: "Upcoming Movies",
      data: upcomingData?.results || [],
      loading: upcomingLoading,
    },
    {
      title: "Popular Movies",
      data: popularData?.results || [],
      loading: popularLoading,
    },
    {
      title: "Top Rated Movies",
      data: topRatedData?.results || [],
      loading: topRatedLoading,
    },
  ];

  // 🔹 Shimmer loader (horizontal row)
  const renderShimmerList = () => (
    <FlatList
      data={[...Array(6).keys()]}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => `shimmer-${item}`}
      renderItem={() => (
        <ShimmerPlaceHolder
          style={styles.shimmerCard}
          shimmerColors={["#222", "#444", "#222"]}
        />
      )}
      contentContainerStyle={{ paddingLeft: 10 }}
    />
  );

  const renderMoviesRow = (section) => {
    if (section.loading) return renderShimmerList();

    return (
      <FlatList
        data={section.data}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("MovieDetails", { movieId: item.id })
            }
            style={{ marginRight: 20 }}
          >
            <View>
              <Image
                style={styles.moviesImage}
                source={{
                  uri: `https://image.tmdb.org/t/p/w500${item.poster_path}`,
                }}
              />
              <Text style={styles.movieTitle}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingLeft: 10, marginBottom: 10 }}
      />
    );
  };

  return (
    <View style={styles.homeScreenContainer}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          style={styles.homeLogoImage}
          source={require("../assets/Logo.png")}
        />
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item, index) =>
          item.id ? item.id.toString() : `key-${index}`
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle}>{section.title}</Text>
        )}
        renderItem={() => null} 
        renderSectionFooter={({ section }) => renderMoviesRow(section)}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={{ paddingBottom: 50 }}
        ListFooterComponent={<View style={{ height: 50 }} />}
      />
    </View>
  );
}
