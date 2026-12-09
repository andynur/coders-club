import { BookOpen, BookOpenText, House, Info, ListChecks, Plus } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

const navigation = [
  { to: '/', label: 'Beranda', Icon: House },
  { to: '/explore', label: 'Koleksi', Icon: BookOpenText },
  { to: '/manage', label: 'Kelola', Icon: ListChecks },
  { to: '/about', label: 'Tentang', Icon: Info },
];

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link className="brand" to="/">
          <span className="brand-icon"><BookOpen size={21} aria-hidden="true" /></span>
          <span>Buku Resep</span>
        </Link>
        <nav className="navigation" aria-label="Navigasi utama">
          {navigation.map(({ to, label, Icon }) => (
            <NavLink className="nav-link" end={to === '/'} key={to} to={to}>
              <Icon size={17} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <Link to="/manage?new=1" className="button button-primary topbar-action">
          <Plus size={18} aria-hidden="true" /> Tambah resep
        </Link>
      </div>
    </header>
  );
}
