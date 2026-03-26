export default function Photos() {
  const photos = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    title: `Création ${i + 1}`,
    description: ['Gel classique', 'Nail art floral', 'Effet dégradé', 'Paillettes chics'][i % 4],
  }));

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-20 md:pt-40 md:pb-32">
        <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-4">
          Portfolio
        </p>
        <h1 className="font-display text-6xl md:text-7xl font-bold text-primary-900 mb-8 leading-tight">
          Galerie
        </h1>
        <p className="text-lg md:text-xl text-primary-700 font-light max-w-2xl">
          Découvrez mes créations et laissez-vous inspirer par la diversité des styles et techniques que je maîtrise.
        </p>
      </div>

      {/* Gallery */}
      <div className="max-w-7xl mx-auto px-6 pb-24 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="group relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-primary-100 to-accent-100 cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={`https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&h=500&fit=crop&crop=entropy&q=80`}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <p className="text-white font-semibold text-lg">{photo.title}</p>
                <p className="text-accent-100 text-sm">{photo.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-24 md:mt-32">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-accent-50 to-accent-100/50 rounded-xl border border-accent-200/50 p-12 md:p-16 text-center shadow-md">
            <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-4">
              Inspirée ?
            </p>
            <h3 className="font-display text-4xl font-bold text-primary-900 mb-4 leading-tight">
              Créons votre style
            </h3>
            <p className="text-lg text-primary-700 mb-10">
              Vous avez vu une création qui vous plaît ? Une inspiration particulière ? Je suis là pour la concrétiser exactement comme vous l'imaginez.
            </p>
            <a 
              href="/rendez-vous" 
              className="inline-block btn-primary text-lg"
            >
              Réserver une séance
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
