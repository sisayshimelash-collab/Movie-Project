import React from "react";
import { useState, useEffect } from "react";
import { searchMovies, getPopulerMovies } from "../services/api";
import MovieCard from "../components/MovieCard";
import "../CSS/Home.css";
function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movie, setmovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopulerMovies();
        setmovies(popularMovies);
      } catch (err) {
        console.log(err);
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
      }
    };
  }, []);

  const movies = getPopulerMovies();

  const handleSearch = (e) => {
    e.preventDefault();

    alert(searchQuery);
    setSearchQuery("");
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="search for movies...."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          search
        </button>
      </form>

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
}

export default Home;
