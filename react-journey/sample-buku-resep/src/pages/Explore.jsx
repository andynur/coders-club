import { BookOpen, SearchX } from 'lucide-react';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import RecipeCard from '../components/RecipeCard.jsx';
import RecipeFilters from '../components/RecipeFilters.jsx';

export default function Explore({ recipes, onToggleFavorite }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const favoritesOnly = searchParams.get('favorit') === '1';
  const categories = [...new Set(recipes.map((recipe) => recipe.category))].sort();
  const searchTerm = query.trim().toLowerCase();
  const visibleRecipes = recipes.filter((recipe) =>
    (recipe.name.toLowerCase().includes(searchTerm) || recipe.ingredients.toLowerCase().includes(searchTerm))
    && (!category || recipe.category === category)
    && (!favoritesOnly || recipe.favorite),
  );

  function updateFavoritesFilter(checked) {
    setSearchParams(checked ? { favorit: '1' } : {}, { replace: true });
  }

  function clearFilters() {
    setQuery('');
    setCategory('');
    if (favoritesOnly) updateFavoritesFilter(false);
  }

  return (
    <div className="page-stack">
      <header className="page-heading collection-heading">
        <h1>Koleksi resep</h1>
        <p>Temukan masakan yang ingin kamu buat dan tandai resep yang ingin kamu simpan sebagai favorit.</p>
      </header>
      {recipes.length ? (
        <>
          <RecipeFilters
            query={query}
            category={category}
            categories={categories}
            favoritesOnly={favoritesOnly}
            onQueryChange={setQuery}
            onCategoryChange={setCategory}
            onFavoritesChange={updateFavoritesFilter}
          />
          <div className="results-heading">
            <p className="muted" role="status">
              {visibleRecipes.length === recipes.length ? `${recipes.length} resep` : `${visibleRecipes.length} dari ${recipes.length} resep`}
            </p>
            {(searchTerm || category || favoritesOnly) && (
              <button className="text-link" type="button" onClick={clearFilters}>Reset filter</button>
            )}
          </div>
          {visibleRecipes.length ? (
            <div className="three-columns recipe-grid">
              {visibleRecipes.map((recipe) => (
                <RecipeCard recipe={recipe} onToggleFavorite={onToggleFavorite} key={recipe.id} />
              ))}
            </div>
          ) : (
            <div className="panel">
              <EmptyState icon={SearchX} title="Tidak ada resep yang cocok" description="Coba kata kunci lain atau atur ulang filter." />
            </div>
          )}
        </>
      ) : (
        <div className="panel">
          <EmptyState icon={BookOpen} title="Koleksi masih kosong" description="Simpan satu resep untuk mulai membangun koleksimu.">
            <Link className="button button-primary" to="/manage?new=1">Simpan resep pertama</Link>
          </EmptyState>
        </div>
      )}
    </div>
  );
}
