import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const API_KEY = "f78e50828d54adc317491ebc0855503b";

  useEffect(() => {
    const fetchTrending = async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}`
      );

      const data = await response.json();
      setMovies(data.results);
    };

    fetchTrending();
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();

    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${query}&api_key=${API_KEY}`
    );

    const data = await response.json();

    setMovies(data.results);
  };

  return (
    <div>

      <form onSubmit={handleSubmit}>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search movies..."
        />

        <button type="submit">Search</button>
      </form>

      <ul>
        {movies.map(movie => (
          <li key={movie.id}>
            <Link to={`/movies/${movie.id}`}>
              {movie.title}
            </Link>
          </li>
        ))}
      </ul>

    </div>
  );
}
