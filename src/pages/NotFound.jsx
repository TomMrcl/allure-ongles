import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-accent-100 to-accent-50 px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-accent-600 mb-4">404</h1>
        <p className="text-2xl font-semibold text-gray-800 mb-4">
          Page non trouvée
        </p>
        <p className="text-gray-600 mb-8">
          Désolé, la page que vous recherchez n'existe pas.
        </p>
        <Link
          to="/"
          className="inline-block bg-accent-600 text-white px-8 py-3 rounded-full hover:bg-accent-700 transition-colors duration-300 font-semibold"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
