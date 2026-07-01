import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navItems = [
  { id: '/', label: 'Accueil' },
  { id: '/about', label: 'A propos' },
  { id: '/services', label: 'Services' },
  { id: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-neutral-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <img
              src="/IMG-20260609-WA0092.jpg"
              alt="BIDENE DEV Logo"
              className="w-9 h-9 rounded-xl object-cover shadow-md group-hover:shadow-glow transition-shadow duration-300"
            />
            <div className="flex flex-col leading-none">
              <span className={`font-display text-lg font-bold transition-colors ${isScrolled ? 'text-neutral-900' : 'text-white'}`}>
                BIDENE
              </span>
              <span className={`text-xs font-medium transition-colors ${isScrolled ? 'text-primary-600' : 'text-primary-300'}`}>
                DEV
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.id}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${location.pathname === item.id
                    ? (isScrolled ? 'text-primary-100 bg-primary-600 shadow-lg shadow-primary-500/20' : 'text-primary-100 bg-primary-600 shadow-lg shadow-primary-500/20')
                    : (isScrolled ? 'text-neutral-600 hover:text-primary-600 hover:bg-neutral-50' : 'text-white/80 hover:text-white hover:bg-white/10')
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+22901434580032"
              className={`text-sm font-medium transition-colors ${isScrolled ? 'text-neutral-600 hover:text-primary-600' : 'text-white/80 hover:text-white'}`}
            >
              +229 01 43 45 80 32
            </a>
            <Link
              to="/contact"
              className="btn-primary text-sm px-5 py-2.5"
            >
              Devis gratuit
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${isScrolled ? 'text-neutral-700 hover:bg-neutral-100' : 'text-white hover:bg-white/10'}`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-neutral-100 px-4 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.id}
              onClick={handleNav}
              className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                location.pathname === item.id
                  ? 'text-primary-600 bg-primary-50'
                  : 'text-neutral-700 hover:text-primary-600 hover:bg-neutral-50'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 mt-2 border-t border-neutral-100 flex flex-col gap-2">
            <a href="tel:+22901434580032" className="text-sm text-center text-neutral-600 font-medium py-2">
              +229 01 43 45 80 32
            </a>
            <Link to="/contact" onClick={handleNav} className="btn-primary justify-center text-sm">
              Devis gratuit
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
