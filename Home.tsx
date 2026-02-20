import { useEffect, useState } from "react";
import { searchMovies } from "../lib/omdb";
import Navbar from "../components/Navbar";
import MovieRow from "../components/MovieRow";
import HeroBanner from "../components/HeroBanner";

const Home = () => {
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    searchMovies("Avengers").then((data) =>
      setMovies(data.Search || [])
    );
  }, []);

  return (
    <div style={{ background: "#000", minHeight: "100vh" }}>
      <Navbar />
      <HeroBanner movie={movies[0]} />
      <MovieRow title="Popular" movies={movies} />
    </div>
  );
};

export default Home;