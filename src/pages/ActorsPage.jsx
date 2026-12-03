import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getActors, IMG } from "../api/tmdb";
import { Loading, ErrorMessage } from "../components/Status";
export default function ActorsPage() {
  const [actors, setActors] = useState([]); const [page,setPage]=useState(1); const [total,setTotal]=useState(1);
  const [loading,setLoading]=useState(true); const [error,setError]=useState("");
  useEffect(()=>{setLoading(true);getActors(page).then(d=>{setActors(d.results||[]);setTotal(Math.min(d.total_pages||1,500));}).catch(e=>setError(e.message)).finally(()=>setLoading(false));},[page]);
  return <div className="page-wrap catalog-page"><div className="page-intro"><div className="eyebrow">ЛИЦА КИНО</div><h1>Популярные актёры</h1><p>Познакомься с людьми, которые создают любимые истории.</p></div>
  {loading?<Loading/>:error?<ErrorMessage message={error}/>:<><div className="actor-grid">{actors.map(a=><Link className="actor-card" to={`/actor/${a.id}`} key={a.id}>{a.profile_path?<img src={`${IMG}${a.profile_path}`} alt={a.name}/>:<div className="actor-placeholder">NOIR</div>}<strong>{a.name}</strong><small>{a.known_for_department || "Актёр"}</small></Link>)}</div><div className="pagination"><button disabled={page===1} onClick={()=>setPage(p=>p-1)}>← Назад</button><span>Страница {page} из {total}</span><button disabled={page>=total} onClick={()=>setPage(p=>p+1)}>Далее →</button></div></>}
  </div>;
}