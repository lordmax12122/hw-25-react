import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Cast() {
  const { movieId } = useParams();
  const [cast, setCast] = useState([]);

  const API_KEY = "f78e50828d54adc317491ebc0855503b";

  useEffect(() => {

    const fetchCast = async () => {

      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${API_KEY}`
      );

      const data = await response.json();

      setCast(data.cast);
    };

    fetchCast();

  }, [movieId]);

  return (
    <ul>
      {cast.map(actor => (
        <li key={actor.id}>
          {actor.name}
        </li>
      ))}
    </ul>
  );
}
