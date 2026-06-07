'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/', icon: '🏠', label: 'Início', id: 'home' },
  { href: '/busca', icon: '🔍', label: 'Busca', id: 'busca' },
  { href: '/album', icon: '📗', label: 'Álbum', id: 'album' },
  { href: '/missoes', icon: '🎯', label: 'Missões', id: 'missoes' },
  { href: '/perfil', icon: '👤', label: 'Perfil', id: 'perfil' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.id}
            href={item.href}
            className={`nav-item ${isActive ? 'active' : ''}`}
            id={`nav-${item.id}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
