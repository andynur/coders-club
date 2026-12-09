import { ArrowRight, Clock3, CookingPot } from 'lucide-react';
import { Link } from 'react-router-dom';
import FavoriteButton from './FavoriteButton.jsx';

export default function RecipeCard({ recipe, onToggleFavorite }) {
  return (
    <article className="panel recipe-card">
      <div className="recipe-card-top">
        <span className="feature-icon"><CookingPot size={19} aria-hidden="true" /></span>
        <FavoriteButton favorite={recipe.favorite} onClick={() => onToggleFavorite(recipe.id)} />
      </div>
      <div className="recipe-card-body">
        <span className="lozenge">{recipe.category}</span>
        <h2>{recipe.name}</h2>
        <p className="recipe-meta"><Clock3 size={16} aria-hidden="true" />{recipe.minutes} menit</p>
      </div>
      <Link className="recipe-card-link text-link" to={`/explore/${recipe.id}`}>
        Lihat resep <span className="sr-only"> {recipe.name}</span>
        <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}
