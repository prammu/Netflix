import { Link } from "react-router-dom";

interface Props {
  title: string;
  movies: any[];
}

const MovieRow = ({ title, movies }: Props) => {
  return (
    <div>
      <h2 style={{ color: "white" }}>{title}</h2>
      <div style={{ display: "flex", overflowX: "scroll", gap: "10px" }}>
        {movies?.map((movie) => (
          <Link key={movie.imdbID} to={`/movie/${movie.imdbID}`}>
            <img
              src={movie.Poster}
              alt={movie.Title}
              style={{ width: "150px" }}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MovieRow;