import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMediaDetails, IMG, BACKDROP } from "../api/tmdb";
import MediaGrid from "../components/MediaGrid";
import { Loading, ErrorMessage } from "../components/Status";

export default function DetailsPage() {
  const {mediaType,id}=useParams();
  const [media,setMedia]=useState(null); const [error,setError]=useState(""); const [saved,setSaved]=useState(false);
  useEffect(()=>{setMedia(null);setError("");getMediaDetails(mediaType,id).then(setMedia).catch(e=>setError(e.message));},[mediaType,id]);
  const addFavorite=()=>{
    const list=JSON.parse(localStorage.getItem("noir-favorites")||"[]");
    if(!list.some(x=>x.id===media.id&&x.mediaType===mediaType)){
      const next=[...list,{...media,mediaType}];localStorage.setItem("noir-favorites",JSON.stringify(next));
    }
    setSaved(true);
  };
  if(error)return <ErrorMessage message={error}/>; if(!media)return <Loading/>;
  const title=media.title||media.name; const credits=media.credits||{};
  const cast=(credits.cast||[]).slice(0,10); const director=(credits.crew||[]).find(x=>x.job==="Director");
  const trailer=(media.videos?.results||[]).find(v=>v.site==="YouTube"&&v.type==="Trailer");
  const similar=media.similar?.results||[];
  return <div className="detail-page">
    <section className="detail-hero" style={{backgroundImage:media.backdrop_path?`linear-gradient(90deg,rgba(13,14,24,.98),rgba(13,14,24,.76) 55%,rgba(13,14,24,.3)),url(${BACKDROP}${media.backdrop_path})`:undefined}}>
      <div className="detail-hero-inner"><img className="detail-poster" src={media.poster_path?`${IMG}${media.poster_path}`:""} alt={title}/><div className="detail-copy"><Link to="/" className="back-link">← На главную</Link><div className="eyebrow">{mediaType==="tv"?"СЕРИАЛ":"ФИЛЬМ"} · NOIR</div><h1>{title}</h1><p className="detail-tagline">{media.tagline}</p><div className="detail-meta"><span>★ {Number(media.vote_average||0).toFixed(1)} / 10</span><span>{(media.release_date||media.first_air_date||"").slice(0,4)}</span><span>{media.runtime?`${media.runtime} мин`:media.number_of_seasons?`${media.number_of_seasons} сезонов`:""}</span></div><p className="overview">{media.overview||"Описание пока не добавлено."}</p>{director&&<p className="director-line">Режиссёр: <strong>{director.name}</strong></p>}<div className="detail-actions"><button className="primary-btn" onClick={addFavorite}>{saved?"✓ В избранном":"♡ В избранное"}</button>{trailer&&<a className="secondary-btn" href={`https://www.youtube.com/watch?v=${trailer.key}`} target="_blank" rel="noreferrer">▶ Смотреть трейлер</a>}</div></div></div>
    </section>
    <div className="page-wrap detail-lower">
      <section className="section"><div className="section-heading"><div><div className="eyebrow">В ГЛАВНЫХ РОЛЯХ</div><h2>Актёрский состав</h2></div></div>
        {cast.length?<div className="cast-grid">{cast.map(person=><Link to={`/actor/${person.id}`} className="cast-card" key={person.id}>{person.profile_path?<img src={`${IMG}${person.profile_path}`} alt={person.name}/>:<div className="cast-placeholder">?</div>}<strong>{person.name}</strong><small>{person.character||"Роль не указана"}</small></Link>)}</div>:<p className="muted">Информация об актёрском составе отсутствует.</p>}
      </section>
      <SectionSimilar items={similar} type={mediaType}/>
    </div>
  </div>;
}
function SectionSimilar({items,type}) {
  return <section className="section"><div className="section-heading"><div><div className="eyebrow">МОЖЕТ ПОНРАВИТЬСЯ</div><h2>Похожие {type==="tv"?"сериалы":"фильмы"}</h2></div></div><MediaGrid items={items.slice(0,6)} type={type}/></section>;
}