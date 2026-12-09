import { Search } from 'lucide-react';

export default function RecipeFilters({
  query, category, categories, favoritesOnly, onQueryChange, onCategoryChange, onFavoritesChange,
}) {
  return (
    <div className="panel recipe-filters">
      <div className="field">
        <label htmlFor="recipe-search">Cari resep</label>
        <span className="search-field">
          <Search size={17} aria-hidden="true" />
          <input id="recipe-search" type="search" value={query} placeholder="Cari nama atau bahan…" onChange={(event) => onQueryChange(event.target.value)} />
        </span>
      </div>
      <div className="field">
        <label htmlFor="recipe-category">Kategori</label>
        <select id="recipe-category" value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="">Semua kategori</option>
          {categories.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <label className="checkbox-field">
        <input type="checkbox" checked={favoritesOnly} onChange={(event) => onFavoritesChange(event.target.checked)} />
        Favorit saja
      </label>
    </div>
  );
}
