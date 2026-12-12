import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../assets/logo.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/features', label: 'Features' },
    { to: '/about', label: 'About' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-frost-border py-3'
          : 'bg-frost-bg/90 backdrop-blur-sm border-b border-frost-border/60 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src={logo}
            alt="Civora Logo"
            className="h-9 w-auto transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-frost-ink tracking-tight">Civora</span>
            <span className="text-[11px] font-medium text-frost-muted">(Developed by Ahzam)</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1 transition-colors ${
                  active ? 'text-frost-accent font-semibold' : 'text-frost-muted hover:text-frost-ink'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-0.5 bg-frost-accent transition-all duration-200 ${
                    active ? 'w-full' : 'w-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden sm:inline-flex text-sm font-medium text-frost-ink hover:text-frost-accent px-3 py-2 transition-colors"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className="ts-btn-primary text-sm font-semibold px-4 py-2 rounded-lg"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
