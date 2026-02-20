import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { searchMovies } from "../lib/omdb";
import MovieRow from "../components/MovieRow";
import Navbar from "../components/Navbar";

const SearchPage = () => {
  const query = new URLSearchParams(useLocation().search).get("q") || "";
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    searchMovies(query).then((data) =>
      setMovies(data.Search || [])
    );
  }, [query]);

  return (
    <div style={{ background: "#000", minHeight: "100vh" }}>
      <Navbar />
      <MovieRow title={`Results for "${query}"`} movies={movies} />
    </div>
  );
};

export default SearchPage;