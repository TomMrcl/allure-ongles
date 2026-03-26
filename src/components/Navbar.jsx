import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Galerie', path: '/galerie' },
    { name: 'Tarifs', path: '/tarifs' },
    { name: 'À propos', path: '/apropos' },
    { name: 'Rendez-vous', path: '/rendez-vous' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-800">Allure</span>
            <span className="text-2xl font-bold text-pink-500">Ongles</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors duration-300 font-medium ${
                  isActive(link.path)
                    ? 'text-accent-600 border-b-2 border-accent-600'
                    : 'text-gray-700 hover:text-accent-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              to="/rendez-vous"
              className="bg-accent-600 text-white px-6 py-2 rounded-full hover:bg-accent-700 transition-colors duration-300 font-medium"
            >
              Prendre RDV
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 rounded transition-colors duration-300 ${
                  isActive(link.path)
                    ? 'bg-accent-100 text-accent-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/rendez-vous"
              onClick={() => setIsOpen(false)}
              className="block w-full bg-accent-600 text-white px-4 py-2 rounded text-center hover:bg-accent-700 transition-colors duration-300 font-medium mt-2"
            >
              Prendre RDV
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
