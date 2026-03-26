import { Check, Gift, Users, Clock, Home, CreditCard } from 'lucide-react';

export default function Tarifs() {
  const services = [
    { category: 'Pose de gel', price: '45€' },
    { category: 'Ongles acryliques', price: '50€' },
    { category: 'Nail art', price: '15€+' },
    { category: 'Manucure', price: '25€' },
    { category: 'Pédicure', price: '35€' },
    { category: 'Remplissage', price: '30€' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-20 md:pt-40 md:pb-32">
        <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-4">
          Tarification
        </p>
        <h1 className="font-display text-6xl md:text-7xl font-bold text-primary-900 mb-8 leading-tight">
          Tarifs
        </h1>
        <p className="text-lg md:text-xl text-primary-700 font-light max-w-2xl">
          Transparence et qualité avant tout. Tous les tarifs incluent le déplacement dans le Tarn-et-Garonne.
        </p>
      </div>

      {/* Prices */}
      <div className="max-w-6xl mx-auto px-6 pb-24 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {services.map((service) => (
            <div
              key={service.category}
              className="card p-8 hover:bg-accent-50/30 transition-colors"
            >
              <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-3">
                {service.category}
              </p>
              <p className="font-display text-5xl font-bold text-accent-600">
                {service.price}
              </p>
            </div>
          ))}
        </div>

        {/* Special Offers */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-accent-50 to-accent-100/50 border border-accent-200/50 rounded-xl p-12 md:p-16 mb-20">
          <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-4">
            Avantages
          </p>
          <h3 className="font-display text-3xl font-bold text-primary-900 mb-10 leading-tight">
            Offres spéciales
          </h3>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-lg bg-accent-100 flex items-center justify-center flex-shrink-0">
                <Gift size={20} className="text-accent-600" />
              </div>
              <div>
                <p className="font-semibold text-primary-900 text-lg">Première visite</p>
                <p className="text-primary-700 text-sm mt-2">-20% de réduction sur votre première pose</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-lg bg-accent-100 flex items-center justify-center flex-shrink-0">
                <Users size={20} className="text-accent-600" />
              </div>
              <div>
                <p className="font-semibold text-primary-900 text-lg">Forfait groupe</p>
                <p className="text-primary-700 text-sm mt-2">15% de réduction à partir de 2 services le même jour</p>
              </div>
            </div>
          </div>
        </div>

        {/* Practical Info */}
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-4">
            À savoir
          </p>
          <h3 className="font-display text-3xl font-bold text-primary-900 mb-12 leading-tight">
            Informations pratiques
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-8">
              <div className="w-10 h-10 rounded-lg bg-accent-100 flex items-center justify-center mb-4">
                <Clock size={24} className="text-accent-600" />
              </div>
              <p className="font-semibold text-primary-900 mb-2 text-lg">Durée</p>
              <p className="text-primary-700 text-sm leading-relaxed">Environ 1h30 pour une pose complète</p>
            </div>
            <div className="card p-8">
              <div className="w-10 h-10 rounded-lg bg-accent-100 flex items-center justify-center mb-4">
                <Home size={24} className="text-accent-600" />
              </div>
              <p className="font-semibold text-primary-900 mb-2 text-lg">Déplacement</p>
              <p className="text-primary-700 text-sm leading-relaxed">À domicile dans le Tarn-et-Garonne</p>
            </div>
            <div className="card p-8">
              <div className="w-10 h-10 rounded-lg bg-accent-100 flex items-center justify-center mb-4">
                <CreditCard size={24} className="text-accent-600" />
              </div>
              <p className="font-semibold text-primary-900 mb-2 text-lg">Paiement</p>
              <p className="text-primary-700 text-sm leading-relaxed">Espèces, carte, chèque</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 md:mt-24">
          <div className="max-w-3xl mx-auto bg-white rounded-xl border-2 border-accent-200/50 p-12 md:p-16 text-center">
            <h3 className="font-display text-3xl font-bold text-primary-900 mb-4 leading-tight">
              Prêt à réserver ?
            </h3>
            <p className="text-lg text-primary-700 mb-10">
              Choisissez votre service et réservez votre créneaux dès maintenant.
            </p>
            <a 
              href="/rendez-vous" 
              className="inline-block btn-primary text-lg"
            >
              Réserver mon rendez-vous
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
