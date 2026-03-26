import { Award, Users, Heart } from 'lucide-react';
import Hero from '../components/Hero';
import Section from '../components/Section';
import Card from '../components/Card';
import { Link } from 'react-router-dom';

export default function Apropos() {
  return (
    <div>
      <Hero
        title="À propos d'Allure ongles"
        subtitle="Découvrez mon histoire et ma passion"
        image="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&h=500&fit=crop"
      />

      {/* Story */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Mon histoire
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Depuis plus de 8 ans, je partage ma passion pour la beauté et l'art
              ongulaire. Ce qui a commencé comme un rêve s'est transformé en une
              véritable vocation.
            </p>
            <p>
              J'ai suivi une formation professionnelle en prothésie ongulaire et
              nail art auprès des meilleurs experts du domaine. Chaque jour, je
              mets à jour mes connaissances et mes techniques pour vous offrir le
              meilleur service possible.
            </p>
            <p>
              Chez Allure Ongles, chaque client est unique. Je prends le temps
              de comprendre vos envies et vos inspirations pour créer des designs
              qui vous ressemblent vraiment.
            </p>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section title="Nos valeurs" isDark>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card
            icon={Award}
            title="Excellence"
            description="Nous utilisons uniquement des produits haut de gamme et les meilleures techniques du marché"
          />
          <Card
            icon={Users}
            title="Professionnalisme"
            description="Hygiène et stérilisation irréprochables pour votre sécurité et bien-être"
          />
          <Card
            icon={Heart}
            title="Passion"
            description="Chaque création est faite avec amour et attention pour votre satisfaction"
          />
        </div>
      </Section>

      {/* Formation */}
      <Section title="Qualifications" subtitle="Formation et certifications">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8">
          <div className="space-y-4">
            <div className="border-l-4 border-accent-600 pl-4 py-2">
              <h4 className="font-semibold text-gray-800">
                Certification en Prothésie ongulaire
              </h4>
              <p className="text-gray-600 text-sm">2016</p>
            </div>
            <div className="border-l-4 border-accent-600 pl-4 py-2">
              <h4 className="font-semibold text-gray-800">
                Advanced Nail Art Formation
              </h4>
              <p className="text-gray-600 text-sm">2018</p>
            </div>
            <div className="border-l-4 border-accent-600 pl-4 py-2">
              <h4 className="font-semibold text-gray-800">
                Certificat d'Hygiène et Sécurité
              </h4>
              <p className="text-gray-600 text-sm">Mise à jour annuelle</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Stats */}
      <Section isDark>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-accent-600 mb-2">8+</p>
            <p className="text-gray-600">Années d'expérience</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-accent-600 mb-2">1000+</p>
            <p className="text-gray-600">Clients satisfaits</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-accent-600 mb-2">100%</p>
            <p className="text-gray-600">Satisfaction client</p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section title="Prêt à découvrir Allure Ongles ?">
        <div className="text-center">
          <Link
            to="/rendez-vous"
            className="inline-block bg-accent-600 text-white px-8 py-3 rounded-full hover:bg-accent-700 transition-colors duration-300 font-semibold"
          >
            Prendre rendez-vous
          </Link>
        </div>
      </Section>
    </div>
  );
}
