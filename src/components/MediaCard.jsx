import { Link } from "react-router-dom";
import { IMG } from "../api/tmdb";

export default function MediaCard({ item, type = "movie" }) {
  const mediaType = item.media_type || type;
  const title = item.title || item.name || "Без названия";
  const poster = item.poster_path ? `${IMG}${item.poster_path}` : "";
  return (
    <article className="media-card">
      <Link to={`/details/${mediaType}/${item.id}`} className="poster-wrap">
        {poster ? <img src={poster} alt={title} loading="lazy" /> : <div className="poster-placeholder">NOIR</div>}
        <span className="rating">★ {Number(item.vote_average || 0).toFixed(1)}</span>
        <span className="card-open">Подробнее ↗</span>
      </Link>
      <div className="media-card-info">
        <h3><Link to={`/details/${mediaType}/${item.id}`}>{title}</Link></h3>
        <p>{(item.release_date || item.first_air_date || "").slice(0,4) || "Год не указан"} <span>·</span> {mediaType === "tv" ? "Сериал" : "Фильм"}</p>
      </div>
    </article>
  );
}