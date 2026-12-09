import { ArrowRight, BookOpen, ChevronRight, Clock3, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroPhoto from '../assets/nasi-goreng-hero.webp';
import CategoryChart from '../components/CategoryChart.jsx';
import EmptyState from '../components/EmptyState.jsx';
import RecipeRecommendations from '../components/RecipeRecommendations.jsx';
import StatCard from '../components/StatCard.jsx';

export default function Dashboard({ recipes, theme }) {
  const favorites = recipes.filter((recipe) => recipe.favorite);
  const averageMinutes = recipes.length
    ? Math.round(recipes.reduce((sum, recipe) => sum + recipe.minutes, 0) / recipes.length)
    : null;

  return (
    <div className="page-stack">
      <section className="hero" aria-labelledby="hero-title">
        <img src={heroPhoto} alt="" className="hero-image" fetchPriority="high" />
        <div className="hero-content">
          <h1 id="hero-title">Mau masak<br className="hero-break" /> apa hari ini?</h1>
          <p>Simpan resep andalan dan temukan ide baru untuk masakan berikutnya.</p>
          <Link to="/explore" className="button hero-button">
            Buka koleksi <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="three-columns summary-grid" aria-label="Ringkasan koleksi">
        <StatCard label="Resep tersimpan" value={recipes.length} icon={BookOpen} tone="blue" />
        <StatCard label="Resep favorit" value={favorites.length} icon={Heart} tone="pink" />
        <StatCard label="Rata-rata durasi" value={averageMinutes ?? '—'} unit={averageMinutes !== null && 'menit'} icon={Clock3} tone="teal" />
      </section>

      <div className="dashboard-grid">
        <CategoryChart recipes={recipes} theme={theme} />
        <section className="panel dashboard-panel" aria-labelledby="favorites-heading">
          <div className="section-heading">
            <h2 id="favorites-heading">Resep favorit</h2>
            {favorites.length > 0 && (
              <Link to="/explore?favorit=1" className="text-link">
                Lihat semua <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>
          {favorites.length > 0 ? (
            <ul className="favorites-list">
              {favorites.slice(0, 3).map((recipe) => (
                <li key={recipe.id}>
                  <Link to={`/explore/${recipe.id}`} className="favorite-row">
                    <span className="feature-icon tone-pink">
                      <Heart size={16} fill="currentColor" aria-hidden="true" />
                    </span>
                    <span className="favorite-row-name">
                      <strong>{recipe.name}</strong>
                      <small>{recipe.category} · {recipe.minutes} menit</small>
                    </span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={Heart}
              title="Belum ada resep favorit"
              description="Ketuk ikon hati pada resep yang ingin kamu temukan lagi."
            />
          )}
        </section>
      </div>

      <RecipeRecommendations />
    </div>
  );
}
