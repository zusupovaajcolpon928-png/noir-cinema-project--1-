import MediaCard from "./MediaCard";
export default function MediaGrid({ items = [], type = "movie" }) {
  if (!items.length) return <div className="empty-state">Пока ничего не найдено.</div>;
  return <div className="media-grid">{items.map((item) => <MediaCard key={`${item.media_type || type}-${item.id}`} item={item} type={type} />)}</div>;
}