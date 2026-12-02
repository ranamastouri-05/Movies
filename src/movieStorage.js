import initialMovies from "./movie";

const STORAGE_KEY = "movies";

export function getMovies() {
  const storedMovies = localStorage.getItem(STORAGE_KEY);
  return storedMovies === null ? initialMovies : JSON.parse(storedMovies);
}
