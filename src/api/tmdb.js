const BASE_URL = "https://api.themoviedb.org/3";
export const IMG = "https://image.tmdb.org/t/p/w500";
export const BACKDROP = "https://image.tmdb.org/t/p/w1280";

async function request(path) {
  const configuredToken = import.meta.env.VITE_TMDB_TOKEN?.trim();
  const token = configuredToken?.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/)?.[0] || configuredToken;
  if (!token) throw new Error("TMDB token not found. Добавь VITE_TMDB_TOKEN в файл .env");
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error(`TMDB error: ${response.status}`);
  return response.json();
}

export const getPopularMovies = (page = 1) => request(`/movie/popular?language=ru-RU&page=${page}`);
export const searchMovies = (query, page = 1) => request(`/search/movie?language=ru-RU&query=${encodeURIComponent(query)}&page=${page}`);
export const getAnime = (page = 1) => request(`/discover/movie?language=ru-RU&with_genres=16&with_original_language=ja&sort_by=popularity.desc&page=${page}`);
export const getCartoons = (page = 1) => request(`/discover/movie?language=ru-RU&with_genres=16&sort_by=popularity.desc&page=${page}`);
export const getSeries = (page = 1) => request(`/tv/popular?language=ru-RU&page=${page}`);
export const getTrends = (page = 1) => request(`/trending/all/week?language=ru-RU&page=${page}`);
export const getActors = (page = 1) => request(`/person/popular?language=ru-RU&page=${page}`);
export const getActorDetails = (id) => request(`/person/${id}?language=ru-RU`);
export const getMediaDetails = (type, id) => request(`/${type}/${id}?language=ru-RU&append_to_response=credits,videos,similar`);
export const getSearchResults = (query, page = 1) => request(`/search/multi?language=ru-RU&query=${encodeURIComponent(query)}&page=${page}`);
