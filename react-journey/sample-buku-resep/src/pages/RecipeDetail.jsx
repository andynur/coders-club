import { ArrowLeft, BookOpen, Clock3, CookingPot, Pencil } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import FavoriteButton from '../components/FavoriteButton.jsx';
import RecipePhoto from '../components/RecipePhoto.jsx';

function IngredientChecklist({ ingredients }) {
  const [checked, setChecked] = useState([]);

  function updateIngredient(index, selected) {
    setChecked((current) => selected ? [...current, index] : current.filter((item) => item !== index));
  }

  return (
    <section className="panel detail-panel ingredients-panel" aria-labelledby="ingredients-heading">
      <div className="section-title">
        <CookingPot size={20} aria-hidden="true" /><h2 id="ingredients-heading">Bahan</h2>
      </div>
      <div className="checklist-status">
        <p className="muted" aria-live="polite">{checked.length} dari {ingredients.length} bahan siap</p>
        <button className="text-link" type="button" aria-disabled={checked.length === 0} onClick={() => checked.length && setChecked([])}>Reset</button>
      </div>
      <ul className="ingredient-checklist">
        {ingredients.map((line, index) => (
          <li key={index}>
            <label>
              <input type="checkbox" checked={checked.includes(index)} onChange={(event) => updateIngredient(index, event.target.checked)} />
              <span>{line}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}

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
        <RecipePhoto recipe={recipe} className="detail-photo" eager />
        <div className="detail-intro">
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
        </div>
      </header>
      <div className="detail-grid">
        <IngredientChecklist key={id} ingredients={recipe.ingredients.split('\n').filter((line) => line.trim())} />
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
