import { Link } from 'react-router-dom';
import { Facebook, Instagram, Phone, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-accent-600">Allure</span> Ongles
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Prothésiste ongulaire professionnelle avec plus de 8 ans d'expérience.
              Sublimez vos ongles avec nos services de qualité supérieure.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/" className="hover:text-accent-600 transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/galerie" className="hover:text-accent-600 transition-colors">
                  Galerie
                </Link>
              </li>
              <li>
                <Link to="/tarifs" className="hover:text-accent-600 transition-colors">
                  Tarifs
                </Link>
              </li>
              <li>
                <Link
                  to="/apropos"
                  className="hover:text-accent-600 transition-colors"
                >
                  À propos
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center space-x-2">
                <Phone size={18} className="text-accent-600" />
                <span>+33 (0)6 XX XX XX XX</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={18} className="text-accent-600" />
                <span>contact@allureongles.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={18} className="text-accent-600" />
                <span>Votre adresse, Ville</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-800 pt-8 pb-8">
          <div className="flex justify-center space-x-6">
            <a
              href="https://facebook.com"
              className="text-gray-400 hover:text-accent-600 transition-colors"
              rel="noopener noreferrer"
              target="_blank"
            >
              <Facebook size={24} />
            </a>
            <a
              href="https://instagram.com"
              className="text-gray-400 hover:text-accent-600 transition-colors"
              rel="noopener noreferrer"
              target="_blank"
            >
              <Instagram size={24} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
          <p>
            &copy; {currentYear} Allure Ongles. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
