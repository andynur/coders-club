import { BookOpen, BookOpenText, House, Info, ListChecks, Palette, Plus } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

const navigation = [
  { to: '/', label: 'Beranda', Icon: House },
  { to: '/explore', label: 'Koleksi', Icon: BookOpenText },
  { to: '/manage', label: 'Kelola', Icon: ListChecks },
  { to: '/about', label: 'Tentang', Icon: Info },
];

export default function Navbar({ theme, onThemeChange }) {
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
        <div className="topbar-actions">
          <label className="theme-picker">
            <span className="sr-only">Tema tampilan</span>
            <Palette size={16} aria-hidden="true" />
            <select value={theme} onChange={(event) => onThemeChange(event.target.value)}>
              <option value="dapur">Dapur</option>
              <option value="atlassian">Atlassian</option>
            </select>
          </label>
          <Link to="/manage?new=1" className="button button-primary topbar-action">
            <Plus size={18} aria-hidden="true" />
            <span>Tambah resep</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
