import { ArrowLeft, BookOpen, Clock3, CookingPot, Pencil } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import FavoriteButton from '../components/FavoriteButton.jsx';

export default function RecipeDetail({ recipes, onToggleFavorite }) {
  const { id } = useParams();
  const recipe = recipes.find((item) => item.id === id);

  if (!recipe) {
    return (
      <section className="panel standalone-panel missing-page">
        <span className="feature-icon"><BookOpen size={24} aria-hidden="true" /></span>
        <h1>Resep tidak ditemukan</h1>
        <p>Resep ini mungkin sudah dihapus atau alamatnya berubah.</p>
        <Link className="button button-primary" to="/explore">Kembali ke koleksi</Link>
      </section>
    );
  }

  return (
    <article className="page-stack">
      <Link className="back-link" to="/explore"><ArrowLeft size={17} aria-hidden="true" /> Kembali ke koleksi</Link>
      <header className="panel detail-heading">
        <div>
          <span className="lozenge">{recipe.category}</span>
          <h1>{recipe.name}</h1>
          <p className="recipe-meta"><Clock3 size={17} aria-hidden="true" /> {recipe.minutes} menit</p>
        </div>
        <div className="action-row">
          <FavoriteButton favorite={recipe.favorite} withLabel onClick={() => onToggleFavorite(recipe.id)} />
          <Link className="button button-secondary" to={`/manage?edit=${encodeURIComponent(recipe.id)}`}>
            <Pencil size={16} aria-hidden="true" /> Edit resep
          </Link>
        </div>
      </header>
      <div className="detail-grid">
        <section className="panel detail-panel">
          <div className="section-title"><CookingPot size={20} aria-hidden="true" /><h2>Bahan</h2></div>
          <ul className="ingredient-list">
            {recipe.ingredients.split('\n').filter((line) => line.trim()).map((line, index) => <li key={index}>{line}</li>)}
          </ul>
        </section>
        <section className="panel detail-panel">
          <h2>Langkah memasak</h2>
          <ol className="step-list">
            {recipe.instructions.split('\n').filter((line) => line.trim()).map((line, index) => (
              <li key={index}><span className="step-number" aria-hidden="true">{index + 1}</span><span>{line}</span></li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
