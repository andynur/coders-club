import { ArrowLeft, BookOpen, CheckCircle2, Heart, Pencil, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import RecipeForm from '../components/RecipeForm.jsx';
import RecipePhoto from '../components/RecipePhoto.jsx';

export default function ManageRecipes({ recipes, onSave, onRemove }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [notice, setNotice] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);
  const dialogRef = useRef(null);
  const cancelRef = useRef(null);
  const headingRef = useRef(null);
  const editId = searchParams.get('edit');
  const editingRecipe = recipes.find((recipe) => recipe.id === editId);
  const showForm = Boolean(editingRecipe) || searchParams.get('new') === '1';

  useEffect(() => {
    if (showForm) {
      window.scrollTo(0, 0);
      headingRef.current?.focus({ preventScroll: true });
    }
  }, [showForm, editId]);

  useEffect(() => {
    if (!pendingDelete) return;
    const dialog = dialogRef.current;
    dialog.returnValue = '';
    dialog.showModal();
    cancelRef.current?.focus();
  }, [pendingDelete]);

  function handleSave(draft, id) {
    onSave(draft, id);
    setNotice(id ? 'Perubahan resep disimpan.' : 'Resep baru ditambahkan.');
    setSearchParams({}, { replace: true });
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  }

  function closeDeleteDialog(event) {
    if (pendingDelete && event.currentTarget.returnValue === 'delete') {
      onRemove(pendingDelete.id);
      setNotice('Resep dihapus dari koleksi.');
      requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
    }
    setPendingDelete(null);
  }

  if (showForm) {
    return (
      <div className="page-stack form-page">
        <Link className="back-link" to="/manage"><ArrowLeft size={17} aria-hidden="true" /> Kembali ke kelola resep</Link>
        <header className="page-heading">
          <h1 ref={headingRef} tabIndex={-1}>{editingRecipe ? 'Edit resep' : 'Tambah resep'}</h1>
          <p>{editingRecipe ? `Perbarui catatan untuk ${editingRecipe.name}.` : 'Isi nama, bahan, dan langkah agar resep mudah dibuat ulang.'}</p>
        </header>
        <RecipeForm
          key={editingRecipe?.id ?? 'new'}
          recipe={editingRecipe}
          onSave={handleSave}
          onCancel={() => setSearchParams({}, { replace: true })}
        />
      </div>
    );
  }

  return (
    <div className="page-stack">
      <header className="page-heading">
        <h1 ref={headingRef} tabIndex={-1}>Kelola resep</h1>
        <p>Perbarui catatan masak atau hapus resep yang sudah tidak kamu perlukan.</p>
      </header>
      {notice && (
        <p className="message message-success" role="status">
          <CheckCircle2 size={18} aria-hidden="true" /> {notice}
        </p>
      )}
      {editId && !editingRecipe && <p className="message message-error" role="alert">Resep yang ingin diedit tidak ditemukan.</p>}
      <section className="panel manage-panel" aria-labelledby="collection-heading">
        <div className="manage-header">
          <h2 id="collection-heading">Resep tersimpan</h2>
          <span className="muted">{recipes.length} resep</span>
        </div>
        {recipes.length ? (
          <ul>
            {recipes.map((recipe) => (
              <li key={recipe.id} className="manage-row">
                <div className="manage-recipe">
                  <RecipePhoto recipe={recipe} className="recipe-thumbnail" />
                  <div className="manage-name">
                    <Link className="manage-link" to={`/explore/${recipe.id}`}>{recipe.name}</Link>
                    <p className="recipe-meta">
                      <span className="lozenge">{recipe.category}</span>
                      {recipe.minutes} menit
                      {recipe.favorite && <Heart size={15} aria-label="Favorit" className="favorite-mark" fill="currentColor" />}
                    </p>
                  </div>
                </div>
                <div className="action-row">
                  <Link className="button button-secondary" to={`?edit=${encodeURIComponent(recipe.id)}`} onClick={() => setNotice('')}>
                    <Pencil size={16} aria-hidden="true" /> Edit<span className="sr-only"> {recipe.name}</span>
                  </Link>
                  <button className="button button-danger" type="button" onClick={() => setPendingDelete(recipe)}>
                    <Trash2 size={16} aria-hidden="true" /> Hapus<span className="sr-only"> {recipe.name}</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState icon={BookOpen} title="Belum ada resep" description="Simpan resep pertama agar bisa dibuka lagi kapan saja.">
            <Link className="button button-primary" to="?new=1">Tambah resep pertama</Link>
          </EmptyState>
        )}
      </section>
      <dialog ref={dialogRef} className="confirm-dialog" aria-labelledby="delete-title" aria-describedby="delete-description" onClose={closeDeleteDialog}>
        <form method="dialog">
          <span className="feature-icon tone-danger"><Trash2 size={22} aria-hidden="true" /></span>
          <h2 id="delete-title">Hapus resep?</h2>
          <p id="delete-description">“{pendingDelete?.name}” akan dihapus dari koleksimu.</p>
          <div className="action-row">
            <button ref={cancelRef} className="button button-secondary" value="cancel">Batal</button>
            <button className="button button-danger-primary" value="delete">Hapus resep</button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
