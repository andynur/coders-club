import { Heart } from 'lucide-react';

export default function FavoriteButton({ favorite, onClick, withLabel = false }) {
  return (
    <button
      type="button"
      className="button button-secondary favorite-button"
      aria-label="Favorit"
      aria-pressed={favorite}
      title={favorite ? 'Hapus dari favorit' : 'Tandai sebagai favorit'}
      onClick={onClick}
    >
      <Heart size={17} fill={favorite ? 'currentColor' : 'none'} aria-hidden="true" />
      {withLabel && 'Favorit'}
    </button>
  );
}
