import { useState } from 'react';
import { Calendar, Clock, Phone, Mail, User } from 'lucide-react';

export default function RendezVous() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const services = [
    'Pose de gel',
    'Ongles acryliques',
    'Nail art',
    'Manucure',
    'Pédicure',
    'Remplissage',
  ];

  const timeSlots = [
    '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', date: '', time: '', service: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-20 md:pt-40 md:pb-32">
        <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-4">
          Réservation
        </p>
        <h1 className="font-display text-6xl md:text-7xl font-bold text-primary-900 mb-8 leading-tight">
          Rendez-vous
        </h1>
        <p className="text-lg md:text-xl text-primary-700 font-light max-w-2xl">
          Réservez votre séance en remplissant le formulaire ci-dessous. Je vous recontacterai pour confirmer.
        </p>
      </div>

      {/* Form Section */}
      <div className="max-w-2xl mx-auto px-6 pb-24 md:pb-32">
        {submitted ? (
          <div className="card p-12 md:p-16 text-center border-2 border-accent-200/50 bg-gradient-to-br from-accent-50 to-accent-100/50">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-accent-100 flex items-center justify-center">
                <Check size={40} className="text-accent-600" />
              </div>
            </div>
            <h3 className="font-display text-3xl font-bold text-primary-900 mb-3">
              Rendez-vous confirmé !
            </h3>
            <p className="text-lg text-primary-700">
              Merci ! Je vous recontacterai très bientôt pour finaliser les détails de votre séance.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Info Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Nom */}
              <div>
                <label className="block text-sm font-semibold text-primary-900 mb-3">
                  Votre nom *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:border-accent-600 focus:ring-2 focus:ring-accent-200 bg-white transition-all"
                  placeholder="Jean Dupont"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-primary-900 mb-3">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:border-accent-600 focus:ring-2 focus:ring-accent-200 bg-white transition-all"
                  placeholder="vous@email.com"
                />
              </div>
            </div>

            {/* Téléphone */}
            <div>
              <label className="block text-sm font-semibold text-primary-900 mb-3">
                Téléphone *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:border-accent-600 focus:ring-2 focus:ring-accent-200 bg-white transition-all"
                placeholder="06 XX XX XX XX"
              />
            </div>

            {/* Service */}
            <div>
              <label className="block text-sm font-semibold text-primary-900 mb-3">
                Service désiré *
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:border-accent-600 focus:ring-2 focus:ring-accent-200 bg-white transition-all"
              >
                <option value="">Sélectionnez un service</option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            {/* Date & Time Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Date */}
              <div>
                <label className="block text-sm font-semibold text-primary-900 mb-3">
                  Date souhaitée *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:border-accent-600 focus:ring-2 focus:ring-accent-200 bg-white transition-all"
                />
              </div>

              {/* Heure */}
              <div>
                <label className="block text-sm font-semibold text-primary-900 mb-3">
                  Heure souhaitée *
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:border-accent-600 focus:ring-2 focus:ring-accent-200 bg-white transition-all"
                >
                  <option value="">Sélectionnez une heure</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-semibold text-primary-900 mb-3">
                Message (optionnel)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:border-accent-600 focus:ring-2 focus:ring-accent-200 bg-white transition-all resize-none"
                placeholder="Décrivez vos envies, inspirations, idées..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full btn-primary text-lg py-4"
            >
              Réserver mon rendez-vous
            </button>
          </form>
        )}

        {/* Contact Alternative */}
        <div className="mt-20 md:mt-24 pt-12 md:pt-16 border-t border-primary-100">
          <p className="text-xs tracking-widest text-accent-600 font-bold uppercase mb-4">
            Alternative
          </p>
          <h3 className="font-display text-2xl font-bold text-primary-900 mb-8">
            Préférez l'appel direct ?
          </h3>
          <p className="text-lg text-primary-700 mb-6">
            Aucun souci ! Vous pouvez aussi me contacter directement par téléphone :
          </p>
          <p className="text-2xl font-semibold text-accent-600">
            +33 (0)6 XX XX XX XX
          </p>
        </div>
      </div>
    </div>
  );
}
