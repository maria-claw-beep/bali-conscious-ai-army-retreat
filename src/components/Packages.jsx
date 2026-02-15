import { motion } from 'framer-motion';
import { Check, Star, Laptop, Gift, Crown } from 'lucide-react';

const packages = [
  {
    name: 'Essential',
    price: '$2,997',
    description: 'Perfect if you already have a Mac Mini',
    icon: Laptop,
    features: [
      '7-day guided setup program',
      'BYOD (Bring Your Own Device)',
      'WhatsApp integration',
      'Calendar & email setup',
      '3 custom skills',
      '30 days support',
    ],
    notIncluded: ['Mac Mini included', 'Extended support'],
    popular: false,
    cta: 'Choose Essential',
  },
  {
    name: 'Elevate',
    price: '$4,997',
    description: 'Extended support and more customization',
    icon: Star,
    features: [
      'Everything in Essential',
      '10 custom skills',
      'Priority support channel',
      'Advanced security hardening',
      'API integrations (5 services)',
      '6 months support',
    ],
    notIncluded: ['Mac Mini included'],
    popular: false,
    cta: 'Choose Elevate',
  },
  {
    name: 'Mac Mini Bundle',
    price: '$8,997',
    description: 'Everything you need, hardware included',
    icon: Gift,
    features: [
      'Mac Mini M2 (16GB RAM, 256GB)',
      'Full 7-day setup program',
      'Pre-configured before arrival',
      'Unlimited custom skills',
      'All integrations included',
      '6 months premium support',
      'Private consultation (2 hrs)',
    ],
    notIncluded: [],
    popular: true,
    cta: 'Choose Bundle',
  },
  {
    name: 'Conscious Creator',
    price: '$12,997',
    description: 'The ultimate concierge experience',
    icon: Crown,
    features: [
      'Everything in Mac Mini Bundle',
      'Mac Mini M2 Pro (32GB RAM)',
      'Custom skill development',
      '1 year premium support',
      'Monthly optimization calls',
      'Priority feature requests',
      'VIP dinner with founders',
    ],
    notIncluded: [],
    popular: false,
    cta: 'Choose Creator',
  },
];

export default function Packages() {
  return (
    <section id="packages" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            className="text-terracotta text-sm font-semibold uppercase tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Investment
          </motion.span>

          <motion.h2
            className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Choose Your Experience
          </motion.h2>

          <motion.p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            All packages include accommodation in our Bali villa, meals, and
            full access to the 7-day program.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              className={`relative rounded-2xl p-6 ${
                pkg.popular
                  ? 'bg-gray-900 text-white shadow-2xl scale-105 z-10'
                  : 'bg-sand/20 text-gray-900'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold text-gray-900 text-sm font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <div className={`w-12 h-12 rounded-xl ${pkg.popular ? 'bg-gold/20' : 'bg-terracotta/10'} flex items-center justify-center mb-4`}>
                  <pkg.icon className={`w-6 h-6 ${pkg.popular ? 'text-gold' : 'text-terracotta'}`} />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-1">{pkg.name}</h3>
                <p className={`text-sm ${pkg.popular ? 'text-gray-400' : 'text-gray-600'}`}>{pkg.description}</p>
              </div>

              <div className="mb-6">
                <span className="font-serif text-4xl font-bold">{pkg.price}</span>
                <span className={`text-sm ${pkg.popular ? 'text-gray-400' : 'text-gray-600'}`}> / person</span>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 ${pkg.popular ? 'text-gold' : 'text-sage'}`} />
                    <span className={`text-sm ${pkg.popular ? 'text-gray-300' : 'text-gray-700'}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.a
                href="#signup"
                className={`block w-full py-3 text-center font-semibold rounded-full transition-colors ${
                  pkg.popular
                    ? 'bg-gold text-gray-900 hover:bg-gold/90'
                    : 'bg-terracotta text-white hover:bg-terracotta/90'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {pkg.cta}
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}