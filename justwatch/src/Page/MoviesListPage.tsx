import React from "react";
import { useParams } from "react-router-dom";
import MoviesList from "../Page/MoviesList";

const MoviesListPage: React.FC = () => {
  const { countryName } = useParams<{ countryName: string }>();
  if (!countryName) return <p>No country selected</p>;
  return <MoviesList country={countryName} />;
};

export default MoviesListPage;
