// src/redux/moviesSlice.js
import { createSlice } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";

const initialState = {
  watchlist: [],
  liked: [],
};

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    setUserMovies: (state, action) => {
      state.watchlist = action.payload.watchlist || [];
      state.liked = action.payload.liked || [];
    },
    addToWatchlist: (state, action) => {
      if (!state.watchlist.find((movie) => movie.id === action.payload.id)) {
        state.watchlist.push(action.payload);
      }
    },
    removeFromWatchlist: (state, action) => {
      state.watchlist = state.watchlist.filter(
        (movie) => movie.id !== action.payload.id
      );
    },
    addToLiked: (state, action) => {
      if (!state.liked.find((movie) => movie.id === action.payload.id)) {
        state.liked.push(action.payload);
      }
    },
    removeFromLiked: (state, action) => {
      state.liked = state.liked.filter(
        (movie) => movie.id !== action.payload.id
      );
    },
    resetMovies: (state) => {
      state.watchlist = [];
      state.liked = [];
    },
  },
});

// ✅ Persist movies per user
export const persistUserMovies = async (userId, state) => {
  try {
    await AsyncStorage.setItem(
      `movies_${userId}`,
      JSON.stringify({
        watchlist: state.watchlist,
        liked: state.liked,
      })
    );
  } catch (e) {
    console.error("Error saving movies:", e);
  }
};

// ✅ Load movies per user
export const loadUserMovies = async (userId, dispatch, setUserMovies) => {
  try {
    const saved = await AsyncStorage.getItem(`movies_${userId}`);
    if (saved) {
      dispatch(setUserMovies(JSON.parse(saved)));
    }
  } catch (e) {
    console.error("Error loading movies:", e);
  }
};

export const {
  setUserMovies,
  addToWatchlist,
  removeFromWatchlist,
  addToLiked,
  removeFromLiked,
  resetMovies,
} = moviesSlice.actions;

export default moviesSlice.reducer;
