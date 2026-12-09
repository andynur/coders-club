import { ChevronDown, Clock3, CookingPot, RefreshCw, WifiOff } from 'lucide-react';
import { useEffect, useState } from 'react';
import EmptyState from './EmptyState.jsx';

const endpoint = 'https://dummyjson.com/recipes?limit=3';

function RecommendationCard({ recipe }) {
  const [photoUnavailable, setPhotoUnavailable] = useState(false);

  return (
    <article className="panel recommendation-card">
      <div className="recommendation-media">
        <CookingPot size={25} aria-hidden="true" />
        {recipe.image && !photoUnavailable && (
          <img src={recipe.image} alt="" width="460" height="270" loading="lazy" onError={() => setPhotoUnavailable(true)} />
        )}
      </div>
      <div className="recommendation-body">
        <div className="recipe-meta">
          <span className="lozenge">{recipe.cuisine}</span>
          <span className="recipe-time"><Clock3 size={15} aria-hidden="true" />{recipe.prepTimeMinutes + recipe.cookTimeMinutes} menit</span>
        </div>
        <h3>{recipe.name}</h3>
        <details>
          <summary>
            Lihat bahan dan langkah <span className="sr-only"> {recipe.name}</span>
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <h4>Bahan</h4>
          <ul className="ingredient-list">
            {recipe.ingredients.map((ingredient, index) => <li key={index}>{ingredient}</li>)}
          </ul>
          <h4>Langkah memasak</h4>
          <ol className="detail-list list-decimal">
            {recipe.instructions.map((step, index) => <li key={index}>{step}</li>)}
          </ol>
        </details>
      </div>
    </article>
  );
}

export default function RecipeRecommendations() {
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState('loading');
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 8000);

    async function loadRecommendations() {
      try {
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();
        if (!Array.isArray(data.recipes) || !data.recipes.every((recipe) =>
          recipe && typeof recipe.name === 'string'
          && Array.isArray(recipe.ingredients) && Array.isArray(recipe.instructions),
        )) throw new Error('Format respons tidak sesuai');

        if (active) {
          setRecipes(data.recipes);
          setStatus('success');
        }
      } catch {
        if (active) setStatus('error');
      } finally {
        clearTimeout(timeout);
      }
    }

    loadRecommendations();
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  function retry() {
    setStatus('loading');
    setAttempt((current) => current + 1);
  }

  return (
    <section aria-labelledby="recommendation-heading" className="recommendations">
      <header className="section-heading">
        <div>
          <h2 id="recommendation-heading">Inspirasi memasak</h2>
          <p className="muted">Tiga ide untuk dicoba saat ingin masak sesuatu yang baru.</p>
        </div>
      </header>
      {status === 'loading' && (
        <>
          <p className="sr-only" role="status">Memuat inspirasi resep…</p>
          <div className="three-columns" aria-hidden="true">
            {[1, 2, 3].map((item) => (
              <div className="panel skeleton-card" key={item}><span /><span /><span /></div>
            ))}
          </div>
        </>
      )}
      {status === 'error' && (
        <div className="panel">
          <p className="sr-only" role="alert">Inspirasi resep belum bisa dimuat.</p>
          <EmptyState icon={WifiOff} title="Inspirasi belum tersedia" description="Coba muat ulang. Koleksimu tetap bisa dibuka.">
            <button type="button" className="button button-secondary" onClick={retry}>
              <RefreshCw size={16} aria-hidden="true" /> Coba lagi
            </button>
          </EmptyState>
        </div>
      )}
      {status === 'success' && (
        recipes.length > 0 ? (
          <div className="three-columns">
            {recipes.map((recipe) => <RecommendationCard recipe={recipe} key={recipe.id} />)}
          </div>
        ) : <p className="message" role="status">Belum ada rekomendasi untuk ditampilkan.</p>
      )}
    </section>
  );
}
