import { useEffect, useState } from "react";
import { getPopularMovies, getTrends } from "../api/tmdb";
import MediaGrid from "../components/MediaGrid";
import Section from "../components/Section";
import { Loading, ErrorMessage } from "../components/Status";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([getPopularMovies(), getTrends()])
      .then(([popular, trending]) => { setMovies(popular.results || []); setTrends((trending.results || []).slice(0,6)); })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);
  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  const hero = movies[0];
  return <div className="page-wrap">
    {hero && <section className="hero" style={{backgroundImage: hero.backdrop_path ? `linear-gradient(90deg, rgba(12,13,22,.98) 0%, rgba(12,13,22,.82) 48%, rgba(12,13,22,.18) 100%), url(https://image.tmdb.org/t/p/original${hero.backdrop_path})` : undefined}}>
      <div className="hero-copy"><div className="eyebrow">ВЫБОР РЕДАКЦИИ · ПОПУЛЯРНОЕ</div><h1>{hero.title}</h1><p>{hero.overview || "Откройте для себя историю, о которой говорят зрители."}</p><div className="hero-meta"><span>★ {hero.vote_average?.toFixed(1)}</span><span>{(hero.release_date || "").slice(0,4)}</span><span>Фильм</span></div><Link className="primary-btn" to={`/details/movie/${hero.id}`}>Смотреть детали <span>↗</span></Link></div>
    </section>}
    <Section eyebrow="СЕЙЧАС СМОТРЯТ" title="Популярные фильмы"><MediaGrid items={movies} /></Section>
    <Section eyebrow="НЕ ПРОПУСТИ" title="В тренде на этой неделе"><MediaGrid items={trends} /></Section>
  </div>;
}