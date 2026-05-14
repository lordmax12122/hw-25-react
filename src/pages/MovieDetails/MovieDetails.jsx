import { useEffect, useState } from "react";
import { useParams, Link, Outlet} from "react-router-dom";

export default function MovieDetails() {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);

  const API_KEY = "f78e50828d54adc317491ebc0855503b";

  useEffect(() => {

    const fetchMovie = async () => {

      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`
      );

      const data = await response.json();

      setMovie(data);
    };

    fetchMovie();

  }, [movieId]);

  if (!movie) {
  return <p>Loading...</p>;
}

  return (
    <div>
      <Link to="home">Home</Link>
      <h2>{movie.title}</h2>

      <p>{movie.overview}</p>

      <h3>Additional information</h3>

      <ul>
        <li>
          <Link to="cast">Cast</Link>
        </li>

        <li>
          <Link to="reviews">Reviews</Link>
        </li>
      </ul>

      <Outlet />

    </div>
  );
}
