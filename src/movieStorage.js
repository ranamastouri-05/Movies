import initialMovies from "./movie";

const STORAGE_KEY = "movies";

export function getMovies() {
  const storedMovies = localStorage.getItem(STORAGE_KEY);

  if (storedMovies === null) {
    return initialMovies;
  }

  const starterGenres = new Map(
    initialMovies.map((movie) => [movie.id, movie.genre])
  );

  return JSON.parse(storedMovies).map((movie) => ({
    ...movie,
    genre: movie.genre || starterGenres.get(movie.id) || "",
  }));
}
