import React, { useEffect, useState } from "react";

type Movie = {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Actors: string;
  Plot: string;
  Poster: string;
  imdbRating: string;
};

type Props = { country: string };

const MoviesList: React.FC<Props> = ({ country }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!country) return;

    const fetchMovies = async () => {
      setLoading(true);
      try {
        const apiKey = "51c5ac62"; // тестовый ключ OMDb
        const titles = Array.from({ length: 5 }, (_, i) => `${country} Movie ${i + 1}`);
        const results: Movie[] = [];

        for (const title of titles) {
          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${apiKey}&t=${encodeURIComponent(title)}&plot=full`
          );
          const data = await res.json();
          if (data.Response === "True") results.push(data);
        }

        setMovies(results);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [country]);

  return (
    <div style={{ padding: "20px" }}>
      <h3>Movies from {country}:</h3>
      {loading && <p>Loading...</p>}
      <ul>
        {movies.map((movie, i) => (
          <li key={i} style={{ marginBottom: "20px" }}>
            <h4>{movie.Title} ({movie.Year})</h4>
            {movie.Poster !== "N/A" && <img src={movie.Poster} alt={movie.Title} width={150} />}
            <p><strong>Rating:</strong> {movie.Rated}</p>
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p><strong>Director:</strong> {movie.Director}</p>
            <p><strong>Actors:</strong> {movie.Actors}</p>
            <p><strong>Duration:</strong> {movie.Runtime}</p>
            <p><strong>Release Date:</strong> {movie.Released}</p>
            <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
            <p><strong>Plot:</strong> {movie.Plot}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MoviesList;
