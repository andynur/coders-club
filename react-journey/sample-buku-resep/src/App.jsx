import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import { initialRecipes } from './data/recipes.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import About from './pages/About.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Explore from './pages/Explore.jsx';
import ManageRecipes from './pages/ManageRecipes.jsx';
import NotFound from './pages/NotFound.jsx';
import RecipeDetail from './pages/RecipeDetail.jsx';

export default function App() {
  const [recipes, setRecipes, storageError] = useLocalStorage(
    'buku-resep.collection.v1',
    initialRecipes,
  );
  const { pathname } = useLocation();
  const mainRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  function saveRecipe(draft, id) {
    if (id) {
      setRecipes((current) => current.map((recipe) =>
        recipe.id === id ? { ...recipe, ...draft } : recipe,
      ));
    } else {
      const id = crypto.getRandomValues(new Uint32Array(3)).join('-');
      const recipe = { ...draft, id, favorite: false };
      setRecipes((current) => [...current, recipe]);
    }
  }

  function removeRecipe(id) {
    setRecipes((current) => current.filter((recipe) => recipe.id !== id));
  }

  function toggleFavorite(id) {
    setRecipes((current) => current.map((recipe) =>
      recipe.id === id ? { ...recipe, favorite: !recipe.favorite } : recipe,
    ));
  }

  return (
    <div className="app-layout">
      <button className="skip-link button button-primary" type="button" onClick={() => mainRef.current.focus()}>
        Langsung ke konten
      </button>
      <Navbar />
      <main className="main-content" ref={mainRef} id="content" tabIndex={-1}>
        {storageError && (
          <p className="message message-error" role="alert">
            Penyimpanan browser tidak tersedia. Perubahan akan hilang saat halaman dimuat ulang.
          </p>
        )}
        <Routes>
          <Route path="/" element={<Dashboard recipes={recipes} />} />
          <Route path="/explore" element={<Explore recipes={recipes} onToggleFavorite={toggleFavorite} />} />
          <Route path="/explore/:id" element={<RecipeDetail recipes={recipes} onToggleFavorite={toggleFavorite} />} />
          <Route path="/manage" element={<ManageRecipes recipes={recipes} onSave={saveRecipe} onRemove={removeRecipe} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
