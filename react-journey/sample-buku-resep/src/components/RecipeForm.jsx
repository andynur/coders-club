import { Save } from 'lucide-react';
import { useState } from 'react';
import { recipeCategories } from '../data/recipes.js';
import RecipePhoto, { isPhotoUrl } from './RecipePhoto.jsx';

const emptyRecipe = { name: '', category: '', minutes: '', ingredients: '', instructions: '' };

function validateRecipe(draft) {
  const errors = {};
  const minutes = Number(draft.minutes);
  if (!draft.name.trim()) errors.name = 'Masukkan nama resep.';
  if (!draft.category) errors.category = 'Pilih satu kategori.';
  if (!Number.isSafeInteger(minutes) || minutes < 1) errors.minutes = 'Masukkan jumlah menit berupa bilangan bulat, minimal 1.';
  if (!draft.ingredients.trim()) errors.ingredients = 'Tambahkan minimal satu bahan.';
  if (!draft.instructions.trim()) errors.instructions = 'Tambahkan minimal satu langkah.';
  if (draft.imageUrl?.trim() && !isPhotoUrl(draft.imageUrl.trim())) {
    errors.imageUrl = 'Masukkan URL foto yang dimulai dengan https://.';
  }
  return errors;
}

function Field({ name, label, help, error, children }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {children}
      {error ? <small className="field-error" id={`${name}-hint`}>{error}</small>
        : help && <small className="muted" id={`${name}-hint`}>{help}</small>}
    </div>
  );
}

export default function RecipeForm({ recipe, onSave, onCancel }) {
  const [draft, setDraft] = useState(recipe ?? emptyRecipe);
  const [submitted, setSubmitted] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(recipe?.imageUrl ?? '');
  const [photoUnavailable, setPhotoUnavailable] = useState(false);
  const imageUrl = draft.imageUrl?.trim() ?? '';
  const errors = submitted ? validateRecipe(draft) : {};

  function updatePhotoPreview() {
    if (imageUrl !== previewUrl) {
      setPhotoUnavailable(false);
      setPreviewUrl(imageUrl);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  function fieldProps(name, hasHelp = false) {
    return {
      id: name,
      name,
      value: draft[name],
      onChange: handleChange,
      required: true,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] || hasHelp ? `${name}-hint` : undefined,
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    const firstInvalid = Object.keys(validateRecipe(draft))[0];
    if (firstInvalid) {
      setSubmitted(true);
      const field = event.currentTarget.elements.namedItem(firstInvalid);
      requestAnimationFrame(() => field?.focus());
      return;
    }

    onSave({
      name: draft.name.trim(),
      category: draft.category,
      minutes: Number(draft.minutes),
      ingredients: draft.ingredients.trim(),
      instructions: draft.instructions.trim(),
      imageUrl,
    }, recipe?.id);
  }

  return (
    <form className="panel recipe-form" onSubmit={handleSubmit} noValidate>
      <div className="form-body">
        {Object.keys(errors).length > 0 && (
          <p className="message message-error" role="alert">Periksa kolom yang ditandai, lalu simpan lagi.</p>
        )}
        <Field name="name" label="Nama resep" error={errors.name}>
          <input {...fieldProps('name')} placeholder="Contoh: Nasi goreng kampung" />
        </Field>
        <div className="form-columns">
          <Field name="category" label="Kategori" error={errors.category}>
            <select {...fieldProps('category')}>
              <option value="">Pilih kategori</option>
              {recipeCategories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </Field>
          <Field name="minutes" label="Durasi (menit)" error={errors.minutes}>
            <input {...fieldProps('minutes')} type="number" min="1" step="1" placeholder="Contoh: 25" />
          </Field>
        </div>
        <div className="form-photo">
          <RecipePhoto
            key={previewUrl}
            recipe={{ id: recipe?.id, imageUrl: previewUrl }}
            className="recipe-thumbnail"
            eager
            onError={() => setPhotoUnavailable(true)}
          />
          <Field name="imageUrl" label="URL foto (opsional)" error={errors.imageUrl} help="Gunakan tautan HTTPS langsung ke gambar yang boleh kamu tampilkan.">
            <input {...fieldProps('imageUrl', true)} onBlur={updatePhotoPreview} required={false} value={draft.imageUrl ?? ''} type="url" placeholder="https://…" />
            {photoUnavailable && imageUrl === previewUrl && <small className="muted" role="status">Pratinjau foto belum bisa dimuat.</small>}
          </Field>
        </div>
        <Field name="ingredients" label="Bahan" error={errors.ingredients} help="Satu bahan per baris. Cantumkan takarannya jika ada.">
          <textarea {...fieldProps('ingredients', true)} rows="4" placeholder="Contoh: 2 piring nasi putih" />
        </Field>
        <Field name="instructions" label="Langkah memasak" error={errors.instructions} help="Tulis satu langkah per baris, sesuai urutan.">
          <textarea {...fieldProps('instructions', true)} rows="5" placeholder="Contoh: Tumis bawang hingga harum." />
        </Field>
      </div>
      <div className="form-actions action-row">
        <button type="button" className="button button-secondary" onClick={onCancel}>Batal</button>
        <button type="submit" className="button button-primary"><Save size={17} aria-hidden="true" /> Simpan resep</button>
      </div>
    </form>
  );
}
