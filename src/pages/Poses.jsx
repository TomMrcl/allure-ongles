import { Sparkles, Gem, Palette, Flower, Footprints, RotateCw, Check } from 'lucide-react';

export default function Poses() {
  const poses = [
    {
      id: 1,
      name: 'Pose de gel',
      description: 'Ongles en gel résistants, brillants naturellement et durables',
      features: ['Durable 3-4 semaines', 'Brillant impeccable', 'Naturel ou coloré'],
      icon: Sparkles,
    },
    {
      id: 2,
      name: 'Ongles acryliques',
      description: 'Prothèses acryliques robustes et personnalisables à votre style',
      features: ['Ultra-résistant', 'Formes variées', 'Teintes illimitées'],
      icon: Gem,
    },
    {
      id: 3,
      name: 'Nail art',
      description: 'Créations artistiques uniques et designs sur-mesure',
      features: ['Design unique', 'Motifs personnalisés', 'Effets spéciaux'],
      icon: Palette,
    },
    {
      id: 4,
      name: 'Manucure',
      description: 'Soin complet des mains avec finition premium',
      features: ['Soin complet', 'Vernis haute qualité', 'Mains sublimes'],
      icon: Flower,
    },
    {
      id: 5,
      name: 'Pédicure',
      description: 'Soin complet et relaxant des pieds et ongles',
      features: ['Soin apaisant', 'Pieds légers', 'Vernis durable'],
      icon: Footprints,
    },
    {
      id: 6,
      name: 'Remplissage',
      description: 'Remplissage et retouche de vos poses existantes',
      features: ['Retouche express', 'Ongles parfaits', 'Durée prolongée'],
      icon: RotateCw,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-20 md:pt-40 md:pb-32">
        <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-4">
          Services
        </p>
        <h1 className="font-display text-6xl md:text-7xl font-bold text-primary-900 mb-8 leading-tight">
          Nos offres
        </h1>
        <p className="text-lg md:text-xl text-primary-700 font-light max-w-2xl">
          6 services pour sublimer vos ongles selon vos envies et votre style de vie.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-24 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {poses.map((pose) => (
            <div
              key={pose.id}
              className="card-lifted p-8 hover:bg-accent-50/30"
            >
              <div className="w-12 h-12 rounded-lg bg-accent-100 flex items-center justify-center mb-4">
                <pose.icon size={28} className="text-accent-600" />
              </div>
              
              <h3 className="font-display text-2xl font-bold text-primary-900 mb-3 leading-snug">
                {pose.name}
              </h3>
              
              <p className="text-primary-700 leading-relaxed mb-6 text-sm">
                {pose.description}
              </p>

              {/* Features */}
              <div className="space-y-3 pt-6 border-t border-primary-100">
                {pose.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <Check size={16} className="text-accent-600 flex-shrink-0" />
                    <span className="text-primary-700 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-24 md:mt-32">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-primary-50/50 to-accent-50/50 rounded-xl border border-primary-100/50 p-12 md:p-16">
            <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-4 text-center">
              Besoin de conseil
            </p>
            <h3 className="font-display text-3xl font-bold text-primary-900 mb-6 text-center leading-tight">
              Trouvons le style qui vous convient
            </h3>
            <p className="text-lg text-primary-700 leading-relaxed text-center mb-10">
              Chaque style a ses avantages. Parlons de vos envies, votre mode de vie et vos préférences pour trouver la solution parfaite.
            </p>
            <div className="text-center">
              <a 
                href="/rendez-vous" 
                className="inline-block btn-primary text-lg"
              >
                Discuter de votre projet
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
