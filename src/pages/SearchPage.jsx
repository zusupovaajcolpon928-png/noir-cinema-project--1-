import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getSearchResults } from "../api/tmdb";
import MediaGrid from "../components/MediaGrid";
import { Loading, ErrorMessage } from "../components/Status";
export default function SearchPage() {
  const [params] = useSearchParams();
  const query = params.get("q") || "";
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    setLoading(true); setError("");
    if (!query.trim()) { setItems([]); setLoading(false); return; }
    getSearchResults(query).then(data => setItems((data.results || []).filter(x => x.media_type !== "person")))
      .catch(e => setError(e.message)).finally(() => setLoading(false));
  }, [query]);
  return <div className="page-wrap catalog-page"><div className="page-intro"><div className="eyebrow">ПОИСК ПО КАТАЛОГУ</div><h1>Результаты поиска</h1><p>Запрос: «{query}»</p></div>{loading ? <Loading /> : error ? <ErrorMessage message={error} /> : <MediaGrid items={items} />}</div>;
}