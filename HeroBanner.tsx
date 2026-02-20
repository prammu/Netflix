interface Props {
  movie: any;
}

const HeroBanner = ({ movie }: Props) => {
  if (!movie) return null;

  return (
    <div style={{ padding: "40px", color: "white", background: "#111" }}>
      <h1>{movie.Title}</h1>
      <p>{movie.Year}</p>
      <img src={movie.Poster} alt={movie.Title} />
    </div>
  );
};

export default HeroBanner;