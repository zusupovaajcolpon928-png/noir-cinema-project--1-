import { useEffect, useState } from "react";
import { getAnime, getCartoons, getSeries, getTrends } from "../api/tmdb";
import MediaGrid from "../components/MediaGrid";
import { Loading, ErrorMessage } from "../components/Status";
const config = {
  anime: { title: "Аниме", desc: "Истории из мира японской анимации", fn: getAnime, type: "movie" },
  cartoons: { title: "Мультфильмы", desc: "Анимация для любого настроения", fn: getCartoons, type: "movie" },
  series: { title: "Сериалы", desc: "Истории, к которым хочется возвращаться", fn: getSeries, type: "tv" },
  trends: { title: "В тренде", desc: "Самые обсуждаемые фильмы и сериалы", fn: getTrends, type: "movie" },
};
export default function CatalogPage({ kind }) {
  const item = config[kind];
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    setLoading(true); setError("");
    item.fn(page).then(result => { setData((result.results || []).filter(entry => entry.media_type !== "person")); setTotalPages(Math.min(result.total_pages || 1, 500)); })
      .catch(e => setError(e.message)).finally(() => setLoading(false));
  }, [kind, page]);
  return <div className="page-wrap catalog-page">
    <div className="page-intro"><div className="eyebrow">КАТАЛОГ NOIR</div><h1>{item.title}</h1><p>{item.desc}</p></div>
    {loading ? <Loading /> : error ? <ErrorMessage message={error} /> : <><MediaGrid items={data} type={item.type} /><div className="pagination"><button disabled={page === 1} onClick={() => {setPage(p=>p-1); window.scrollTo(0,0);}}>← Назад</button><span>Страница {page} из {totalPages}</span><button disabled={page >= totalPages} onClick={() => {setPage(p=>p+1); window.scrollTo(0,0);}}>Далее →</button></div></>}
  </div>;
}