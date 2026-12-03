import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IMG } from "../api/tmdb";
export default function FavoritesPage() {
  const [favorites,setFavorites]=useState([]);
  useEffect(()=>{try{setFavorites(JSON.parse(localStorage.getItem("noir-favorites")||"[]"));}catch{setFavorites([]);}},[]);
  const remove=(id,type)=>{const next=favorites.filter(x=>!(x.id===id&&x.mediaType===type));setFavorites(next);localStorage.setItem("noir-favorites",JSON.stringify(next));};
  return <div className="page-wrap catalog-page"><div className="page-intro"><div className="eyebrow">ТВОЯ КОЛЛЕКЦИЯ</div><h1>Избранное</h1><p>Фильмы и сериалы, которые ты сохранила.</p></div>
  {!favorites.length?<div className="empty-state">Здесь пока пусто. Открой фильм и нажми «В избранное».</div>:<div className="media-grid">{favorites.map(item=><article className="media-card" key={`${item.mediaType}-${item.id}`}><Link to={`/details/${item.mediaType}/${item.id}`} className="poster-wrap">{item.poster_path?<img src={`${IMG}${item.poster_path}`} alt={item.title||item.name}/>:<div className="poster-placeholder">NOIR</div>}<span className="rating">★ {Number(item.vote_average||0).toFixed(1)}</span></Link><div className="media-card-info"><h3>{item.title||item.name}</h3><p>{item.mediaType==="tv"?"Сериал":"Фильм"}</p><button className="remove-btn" onClick={()=>remove(item.id,item.mediaType)}>Убрать из избранного</button></div></article>)}</div>}</div>;
}