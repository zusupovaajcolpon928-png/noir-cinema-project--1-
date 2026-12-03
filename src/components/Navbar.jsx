import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const links = [
  ["/", "Главная"], ["/anime", "Аниме"], ["/cartoons", "Мультфильмы"],
  ["/series", "Сериалы"], ["/trends", "В тренде"], ["/actors", "Актёры"],
  ["/favorites", "Избранное"],
];

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const submit = (event) => {
    event.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };
  return (
    <header className="topbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand"><span className="brand-mark">N</span> NOIR<span className="brand-dot">.</span></NavLink>
        <nav className="nav-links">
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>{label}</NavLink>)}
        </nav>
        <form className="search-form" onSubmit={submit}>
          <span>⌕</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Найти фильм..." aria-label="Поиск фильмов" />
        </form>
      </div>
    </header>
  );
}