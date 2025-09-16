const API_KEY = import.meta.env.VITE_OMDB_API || "";
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {
  if (!query) return [];
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
  const data = await res.json();
  return data.Search || [];
};

export const getMovieDetails = async (id) => {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
  return res.json();
};
