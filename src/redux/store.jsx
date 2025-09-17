import { configureStore } from "@reduxjs/toolkit";
import moviesReducer, { setMoviesState } from "./MovieSlice";
import { saveMoviesState, loadMoviesState } from "./Storage";

const store = configureStore({
  reducer: {
    movies: moviesReducer,
  },
});

// ✅ Function to load movies for a logged-in user
export const loadUserMovies = async (userId) => {
  const state = await loadMoviesState(userId);
  store.dispatch(setMoviesState(state));
};

// ✅ Function to watch Redux and save for that user
export const persistUserMovies = (userId) => {
  store.subscribe(() => {
    const state = store.getState().movies;
    saveMoviesState(userId, state);
  });
};

export default store;
