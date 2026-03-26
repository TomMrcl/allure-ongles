import { Sparkles, Gem, Palette, Zap } from 'lucide-react';

export default function Presentation() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-20 md:pt-40 md:pb-32">
        <div className="max-w-3xl">
          <p className="text-sm md:text-base tracking-widest text-accent-600 font-bold uppercase mb-4">
            Bienvenue chez
          </p>
          <h1 className="font-display text-6xl md:text-7xl font-bold text-primary-900 leading-tight mb-8">
            Léa
          </h1>
          <p className="text-xl md:text-2xl text-primary-700 font-light leading-relaxed mb-8">
            21 ans • <span className="font-semibold">Prothésiste Ongulaire</span>
          </p>
          <p className="text-lg text-primary-600 leading-relaxed max-w-2xl">
            Passionnée par l'art de sublimer vos mains avec douceur, expertise et bonne humeur.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="bg-gradient-to-b from-accent-50/40 to-primary-50/30 border-y border-primary-100/30">
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-display text-4xl font-bold text-primary-900 mb-8 leading-tight">
                Mon histoire
              </h2>
              <div className="space-y-6">
                <p className="text-lg text-primary-700 leading-relaxed">
                  En <strong className="text-primary-900">2023</strong>, j'ai découvert ma vraie passion : les ongles. Depuis ce jour, c'est devenu bien plus qu'un hobby — c'est mon univers, ma créativité, mon amour du détail.
                </p>
                <p className="text-lg text-primary-700 leading-relaxed">
                  En <strong className="text-primary-900">février 2026</strong>, j'ai décidé de me former professionnellement pour pouvoir vous proposer des poses faites avec soin, expertise et passion.
                </p>
              </div>
            </div>
            
            <div className="card-lifted p-10 md:p-12">
              <div className="space-y-8">
                <div className="border-b border-accent-100 pb-6">
                  <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-3">
                    Depuis
                  </p>
                  <p className="text-2xl font-display font-bold text-primary-900">2023</p>
                  <p className="text-primary-700 text-sm mt-2">Passionnée par les ongles</p>
                </div>
                <div>
                  <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-3">
                    Formation
                  </p>
                  <p className="text-2xl font-display font-bold text-primary-900">Février 2026</p>
                  <p className="text-primary-700 text-sm mt-2">Diplômée Prothésiste Ongulaire</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="max-w-3xl ml-auto">
          <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-4">
            Ma philosophie
          </p>
          <h2 className="font-display text-4xl font-bold text-primary-900 mb-10 leading-tight">
            À domicile, chez vous
          </h2>
          <p className="text-lg text-primary-700 leading-relaxed mb-6">
            Je me déplace directement chez vous dans le <strong className="text-primary-900">Tarn-et-Garonne</strong> et alentours, pour un moment de détente dans votre intimité.
          </p>
          <p className="text-lg text-primary-700 leading-relaxed">
            Parce que se sentir bien commence par se sentir à l'aise. Aucun stress, aucune hâte — juste votre confort et votre bien-être.
          </p>
        </div>
      </div>

      {/* Approach */}
      <div className="bg-gradient-to-b from-primary-50/30 to-accent-50/40 border-y border-primary-100/30">
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
          <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-4">
            Adaptabilité
          </p>
          <h2 className="font-display text-4xl font-bold text-primary-900 mb-6 leading-tight max-w-2xl">
            Votre vision, ma réalité
          </h2>
          <p className="text-lg text-primary-700 leading-relaxed max-w-2xl mb-12">
            Chaque main est unique, chaque style l'est aussi. Je m'adapte à vos envies pour créer des ongles qui vous ressemblent.
          </p>
          
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: 'Naturel & Discret', icon: 'sparkles' },
              { label: 'Chic & Élégant', icon: 'gem' },
              { label: 'Artistique', icon: 'palette' },
              { label: 'Audacieux', icon: 'zap' }
            ].map((style) => {
              const IconMap = {
                sparkles: Sparkles,
                gem: Gem,
                palette: Palette,
                zap: Zap
              };
              const Icon = IconMap[style.icon];
              return (
                <div key={style.label} className="card p-6 text-center hover:bg-accent-50/50 group">
                  <div className="w-10 h-10 rounded-lg bg-accent-100 flex items-center justify-center mx-auto mb-3">
                    <Icon size={24} className="text-accent-600" />
                  </div>
                  <p className="font-medium text-primary-900">{style.label}</p>
                </div>
              );
            })}
          </div>

          <p className="text-lg text-primary-700 leading-relaxed mt-14 italic max-w-2xl">
            "Votre vision, vos envies, vos souhaits — je suis là pour les sublimer avec passion et expertise."
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-accent-50 to-accent-100/50 rounded-xl border border-accent-200/50 p-12 md:p-16 text-center shadow-md">
          <h3 className="font-display text-4xl font-bold text-primary-900 mb-4 leading-tight">
            Prêt à sublimer vos ongles ?
          </h3>
          <p className="text-lg text-primary-700 mb-10">
            Réservez votre rendez-vous et laissez-moi créer de la magie sur vos mains.
          </p>
          <a 
            href="/rendez-vous" 
            className="inline-block btn-primary text-lg"
          >
            Prendre rendez-vous
          </a>
        </div>
      </div>
    </div>
  );
}
