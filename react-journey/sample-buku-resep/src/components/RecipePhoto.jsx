import { CookingPot } from 'lucide-react';
import { useState } from 'react';
import bruschetta from '../assets/recipes/bruschetta-tomat.webp';
import gyoza from '../assets/recipes/gyoza-sayur.webp';
import nasiGoreng from '../assets/recipes/nasi-goreng.webp';
import pasta from '../assets/recipes/pasta-tomat.webp';
import soto from '../assets/recipes/soto-ayam.webp';
import tahu from '../assets/recipes/tahu-kecap.webp';

const samplePhotos = new Map([
  ['nasi-goreng', nasiGoreng],
  ['bruschetta-tomat', bruschetta],
  ['gyoza-sayur', gyoza],
  ['pasta-tomat', pasta],
  ['soto-ayam', soto],
  ['tahu-kecap', tahu],
]);

export function isPhotoUrl(value) {
  if (!value) return false;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

export default function RecipePhoto({ recipe, className = '', eager = false, onError }) {
  const customPhoto = isPhotoUrl(recipe.imageUrl) ? recipe.imageUrl : undefined;
  const samplePhoto = samplePhotos.get(recipe.id);
  const [failedPhotos, setFailedPhotos] = useState([]);
  const source = [customPhoto, samplePhoto].find((photo) => photo && !failedPhotos.includes(photo));

  return (
    <div className={`recipe-photo ${className}`}>
      <CookingPot size={24} aria-hidden="true" />
      {source && (
        <img
          key={source}
          src={source}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => {
            setFailedPhotos((current) => [...current, source]);
            if (source === customPhoto) onError?.();
          }}
        />
      )}
    </div>
  );
}
