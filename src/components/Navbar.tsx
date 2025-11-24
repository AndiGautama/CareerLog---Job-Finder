'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path ? 'active-link' : '';
  };

  return (
    <nav className="navbar navbar-expand-lg glass-panel sticky-top mb-4 py-3">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" href="/" style={{ color: 'var(--color-beaver)' }}>
          CareerLog 
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav gap-4">
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/')}`} href="/">Dashboard Saya</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/add')}`} href="/add">Catat Lamaran</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/explore')}`} href="/explore">Cari Loker Online</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/history')}`} href="/history">History</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}