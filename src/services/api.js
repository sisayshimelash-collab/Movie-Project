const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = "56f50b8f4f11da2f5ed1a05bef9452aa";

// Get popular movies
export const getPopulerMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);

  const data = await response.json();
  return data.results;
};

// Search movies
export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
  );

  const data = await response.json();
  return data.results;
};
