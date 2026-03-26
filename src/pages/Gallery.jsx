import Hero from '../components/Hero';
import Section from '../components/Section';

export default function Gallery() {
  const galleryItems = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    title: `Création ${i + 1}`,
  }));

  return (
    <div>
      <Hero
        title="Galerie de nos créations ongles"
        subtitle="Découvrez notre portfolio de nail art et prothèses"
        image="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&h=500&fit=crop"
      />

      <Section title="Notre travail" subtitle="Galerie complète de nos créations">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer bg-gray-200"
            >
              <img
                src={`https://images.unsplash.com/photo-160465489${item.id}610-df63bc536371?w=400&h=400&fit=crop`}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                <p className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section isDark>
        <div className="text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            Vous avez une idée en tête ?
          </h3>
          <p className="text-gray-600 text-lg mb-8">
            Contactez-nous pour discuter de votre projet nail art personnalisé
          </p>
          <a
            href="/rendez-vous"
            className="inline-block bg-accent-600 text-white px-8 py-3 rounded-full hover:bg-accent-700 transition-colors duration-300 font-semibold"
          >
            Réserver une consultation
          </a>
        </div>
      </Section>
    </div>
  );
}
