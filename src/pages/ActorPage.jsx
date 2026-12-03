import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getActorDetails, IMG } from "../api/tmdb";
import { Loading, ErrorMessage } from "../components/Status";
export default function ActorPage() {
  const {id}=useParams(); const [actor,setActor]=useState(null); const [error,setError]=useState("");
  useEffect(()=>{setActor(null);setError("");getActorDetails(id).then(setActor).catch(e=>setError(e.message));},[id]);
  if(error)return <ErrorMessage message={error}/>; if(!actor)return <Loading/>;
  return <div className="page-wrap detail-page"><Link to="/actors" className="back-link">← Все актёры</Link><section className="actor-profile">
    {actor.profile_path?<img src={`${IMG}${actor.profile_path}`} alt={actor.name}/>:<div className="actor-placeholder large">NOIR</div>}
    <div><div className="eyebrow">АКТЁР / ЛИЧНОСТЬ</div><h1>{actor.name}</h1><div className="actor-facts"><span>{actor.known_for_department || "Кино"}</span>{actor.birthday&&<span>Дата рождения: {actor.birthday}</span>}{actor.place_of_birth&&<span>{actor.place_of_birth}</span>}</div><h3>Биография</h3><p className="biography">{actor.biography || "Биография пока не добавлена в TMDB."}</p></div>
  </section></div>;
}