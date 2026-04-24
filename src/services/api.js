import { IDLE_FETCHER } from "react-router-dom";

const API_KEY = "56f50b8f4f11da2f5ed1a05bef9452aa";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopulerMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key= ${API_KEY}`);
  const data = await response.json();
  return data.results;
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key= ${API_KEY}&query ={encodedURLComponent(query)}`,
  );
  const data = await response.json();
  return data.results;
};
