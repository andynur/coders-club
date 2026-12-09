import { ArrowRight, BookOpen, Heart, HardDrive } from 'lucide-react';
import { Link } from 'react-router-dom';
import kitchenPhoto from '../assets/recipes/dapur.webp';

export default function About() {
  return (
    <div className="page-stack">
      <header className="panel about-hero">
        <div className="page-heading">
          <h1>Tentang Buku Resep</h1>
          <p>Tempat untuk menyimpan resep yang kamu masak dan menemukan kembali masakan yang paling kamu sukai.</p>
          <Link to="/explore" className="button button-primary">Buka koleksi <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <img src={kitchenPhoto} alt="" width="512" height="512" decoding="async" />
      </header>
      <div className="three-columns">
        <section className="panel about-card">
          <span className="feature-icon tone-blue"><BookOpen size={21} aria-hidden="true" /></span>
          <h2>Catat resep versimu</h2>
          <p>Simpan bahan, langkah, dan durasi. Perbarui catatan saat menemukan cara memasak yang lebih cocok untukmu.</p>
        </section>
        <section className="panel about-card">
          <span className="feature-icon tone-pink"><Heart size={21} aria-hidden="true" /></span>
          <h2>Temukan lagi favoritmu</h2>
          <p>Tandai resep andalan agar mudah ditemukan dari beranda atau lewat filter favorit di koleksi.</p>
        </section>
        <section className="panel about-card">
          <span className="feature-icon tone-teal"><HardDrive size={21} aria-hidden="true" /></span>
          <h2>Tersimpan di browser</h2>
          <p>Koleksi tersedia di browser ini. Menghapus data situs akan menghapus resep dan perubahan yang kamu simpan.</p>
        </section>
      </div>
    </div>
  );
}
