import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Reviews() {
  const { movieId } = useParams();
  const [reviews, setReviews] = useState([]);

  const API_KEY = "f78e50828d54adc317491ebc0855503b";

  useEffect(() => {

    const fetchReviews = async () => {

      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/reviews?api_key=${API_KEY}`
      );

      const data = await response.json();

      setReviews(data.results);
    };

    fetchReviews();

  }, [movieId]);

  if (reviews.length === 0) {
    return <p>No reviews</p>;
  }

  return (
    <ul>

      {reviews.map(review => (
        <li key={review.id}>

          <h4>{review.author}</h4>

          <p>{review.content}</p>

        </li>
      ))}

    </ul>
  );
}
