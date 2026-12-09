import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="panel standalone-panel missing-page">
      <span className="feature-icon"><Compass size={24} aria-hidden="true" /></span>
      <h1>Halaman tidak ditemukan</h1>
      <p>Periksa alamat halaman atau mulai lagi dari beranda.</p>
      <div className="action-row">
        <Link className="button button-primary" to="/">Kembali ke beranda</Link>
        <Link className="button button-secondary" to="/explore">Buka koleksi</Link>
      </div>
    </section>
  );
}
