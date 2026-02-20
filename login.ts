const API_KEY = "YOUR_OMDB_API_KEY";
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query: string) => {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
  return res.json();
};

export const getMovieDetails = async (id: string) => {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}`);
  return res.json();
};