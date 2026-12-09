import { ArrowRight, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import FavoriteButton from './FavoriteButton.jsx';
import RecipePhoto from './RecipePhoto.jsx';

export default function RecipeCard({ recipe, onToggleFavorite }) {
  return (
    <article className="panel recipe-card">
      <div className="recipe-card-cover">
        <RecipePhoto recipe={recipe} className="recipe-card-photo" />
        <FavoriteButton favorite={recipe.favorite} onClick={() => onToggleFavorite(recipe.id)} />
      </div>
      <div className="recipe-card-body">
        <div className="recipe-card-top">
          <span className="lozenge">{recipe.category}</span>
          <p className="recipe-time muted"><Clock3 size={16} aria-hidden="true" />{recipe.minutes} menit</p>
        </div>
        <h2>{recipe.name}</h2>
      </div>
      <Link className="recipe-card-link text-link" to={`/explore/${recipe.id}`}>
        Lihat resep <span className="sr-only"> {recipe.name}</span>
        <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}
