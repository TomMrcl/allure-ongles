import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
    { name: 'Présentation', path: '/presentation' },
    { name: 'Photos', path: '/photos' },
    { name: 'Poses', path: '/poses' },
    { name: 'Tarifs', path: '/tarifs' },
    { name: 'Rendez-vous', path: '/rendez-vous' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 left-6 z-50 md:hidden bg-white text-primary-900 p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-white to-primary-50/30 border-r border-primary-100/50 shadow-lg transform transition-transform duration-300 z-40 flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header */}
        <div className="px-8 py-10 border-b border-primary-100/50">
          <div className="inline-block">
            <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-3">
              Prothésiste
            </p>
            <h1 className="font-display text-4xl font-bold text-primary-900">
              Léa
            </h1>
          </div>
          <p className="text-xs text-primary-600 font-medium mt-3 tracking-wide opacity-75">
            ONGULAIRE • TARN-ET-GARONNE
          </p>
        </div>

        {/* Menu */}
        <nav className="flex-1 px-6 py-8 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium text-sm transition-all duration-300 ease-out ${
                isActive(item.path)
                  ? 'bg-accent-50 text-accent-700 border-l-2 border-accent-600 pl-3 shadow-sm'
                  : 'text-primary-700 hover:bg-primary-50/60 hover:text-accent-600'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Contact Info */}
        <div className="px-6 py-8 space-y-6 border-t border-primary-100/50 bg-gradient-to-t from-accent-50/30 to-transparent">
          <div>
            <p className="text-xs tracking-widest text-primary-600 font-semibold uppercase mb-3 opacity-75">
              Téléphone
            </p>
            <p className="text-sm font-semibold text-accent-600">
              +33 (0)6 XX XX XX XX
            </p>
          </div>
          <div>
            <p className="text-xs tracking-widest text-primary-600 font-semibold uppercase mb-3 opacity-75">
              Localisation
            </p>
            <p className="text-sm text-primary-700">
              Tarn-et-Garonne
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
        />
      )}
    </>
  );
}
