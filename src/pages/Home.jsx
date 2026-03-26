import { Link } from 'react-router-dom';
import { Sparkles, Award, Clock } from 'lucide-react';
import Hero from '../components/Hero';
import Section from '../components/Section';
import Card from '../components/Card';

export default function Home() {
  const features = [
    {
      icon: Sparkles,
      title: 'Expertise',
      description: 'Plus de 8 ans d\'expérience en prothésie ongulaire et nail art',
    },
    {
      icon: Award,
      title: 'Qualité',
      description: 'Produits haut de gamme et techniques de dernière génération',
    },
    {
      icon: Clock,
      title: 'Flexibilité',
      description: 'Horaires adaptés à votre emploi du temps, réservation en ligne',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <Hero
        title="Sublimez vos ongles"
        subtitle="Allure Ongles - Prothésiste ongulaire professionnelle"
        image="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&h=500&fit=crop"
        cta="Prendre rendez-vous"
        ctaLink="/rendez-vous"
      />

      {/* Features */}
      <Section title="Nos atouts" isDark>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Card
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Section>

      {/* Gallery Preview */}
      <Section 
        title="Galerie" 
        subtitle="Découvrez nos dernières créations"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 bg-accent-100"
            >
              <img
                src={`https://images.unsplash.com/photo-160465489${item}610-df63bc536371?w=300&h=300&fit=crop`}
                alt={`Création ${item}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link
            to="/galerie"
            className="inline-block bg-accent-600 text-white px-8 py-3 rounded-full hover:bg-accent-700 transition-colors duration-300 font-semibold"
          >
            Voir la galerie complète
          </Link>
        </div>
      </Section>

      {/* Services Preview */}
      <Section 
        title="Nos services" 
        subtitle="Une large gamme de services pour sublimer vos ongles"
        isDark
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Pose de gel',
              description: 'Pose et renforcement de gel pour des ongles résistants et brillants',
            },
            {
              title: 'Ongles acryliques',
              description: 'Prothèses acryliques personnalisées à votre style',
            },
            {
              title: 'Nail art',
              description: 'Créations artistiques et designs personnalisés',
            },
            {
              title: 'Manucure',
              description: 'Soin et beauté des mains avec vernis premium',
            },
            {
              title: 'Pédicure',
              description: 'Soin complet des pieds et ongles',
            },
            {
              title: 'Remplissage',
              description: 'Remplissage et correction de vos poses existantes',
            },
          ].map((service) => (
            <Card
              key={service.title}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section title="Prendre rendez-vous">
        <div className="text-center">
          <p className="text-primary-700 text-lg mb-8">
            Réservez votre session de beauté en ligne ou par téléphone
          </p>
          <Link
            to="/rendez-vous"
            className="inline-block bg-accent-600 text-white px-8 py-3 rounded-full hover:bg-accent-700 transition-colors duration-300 font-semibold"
          >
            Réserver maintenant
          </Link>
        </div>
      </Section>
    </div>
  );
}
