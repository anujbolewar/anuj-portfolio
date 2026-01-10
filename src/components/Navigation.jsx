import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

const Navigation = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-surface/80 backdrop-blur">
      <div className="container-page flex items-center justify-between py-4">
        <Link to="/" className="text-lg font-semibold text-arch">
          anuj.dev
        </Link>
        <nav className="flex items-center gap-6 text-sm uppercase tracking-tight">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `transition-colors hover:text-accent ${isActive ? 'text-accent' : 'text-muted'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
