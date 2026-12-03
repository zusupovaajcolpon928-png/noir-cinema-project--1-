import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import SearchPage from "./pages/SearchPage";
import DetailsPage from "./pages/DetailsPage";
import ActorsPage from "./pages/ActorsPage";
import ActorPage from "./pages/ActorPage";
import FavoritesPage from "./pages/FavoritesPage";

export default function App() {
  return <div className="app-shell">
    <Navbar />
    <main className="main-content">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/anime" element={<CatalogPage kind="anime" />} />
        <Route path="/cartoons" element={<CatalogPage kind="cartoons" />} />
        <Route path="/series" element={<CatalogPage kind="series" />} />
        <Route path="/trends" element={<CatalogPage kind="trends" />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/details/:mediaType/:id" element={<DetailsPage />} />
        <Route path="/actors" element={<ActorsPage />} />
        <Route path="/actor/:id" element={<ActorPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
    </main>
    <footer className="footer"><span className="brand"><span className="brand-mark">N</span> NOIR<span className="brand-dot">.</span></span><p>Открывай истории. Находи своё кино.</p><small>Данные о фильмах предоставлены TMDB.</small></footer>
  </div>;
}