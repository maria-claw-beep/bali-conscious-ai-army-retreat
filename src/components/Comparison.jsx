import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const comparisons = [
  { diy: 'Weeks of trial and error', us: '7 days guided setup', highlight: true },
  { diy: 'Security vulnerabilities', us: 'Hardened and audited', highlight: true },
  { diy: 'Generic configuration', us: 'Personalized to your workflow', highlight: false },
  { diy: 'No ongoing support', us: '6 months of support included', highlight: true },
  { diy: 'Frustrating troubleshooting', us: 'Expert guidance on-site', highlight: false },
  { diy: 'Incomplete integrations', us: 'Full WhatsApp, Calendar, Email setup', highlight: false },
];

export default function Comparison() {
  return (
    <section className="py-24 bg-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            className="text-gold text-sm font-semibold uppercase tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Comparison
          </motion.span>

          <motion.h2
            className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            DIY vs. Retreat Experience
          </motion.h2>
        </div>

        <motion.div
          className="bg-gray-800 rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid grid-cols-3 bg-gray-700 text-white font-semibold">
            <div className="p-4"></div>
            <div className="p-4 text-center border-l border-gray-600">DIY Setup</div>
            <div className="p-4 text-center border-l border-gray-600 text-gold">With Us</div>
          </div>

          {comparisons.map((item, index) => (
            <motion.div
              key={item.diy}
              className={`grid grid-cols-3 border-t border-gray-700 ${
                item.highlight ? 'bg-gray-800/50' : ''
              }`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.05 }}
            >
              <div className="p-4 text-gray-400 text-sm flex items-center">
                {index + 1}
              </div>
              <div className="p-4 border-l border-gray-700">
                <div className="flex items-center gap-3 text-gray-400">
                  <X className="w-5 h-5 text-red-400 flex-shrink-0" />
                  <span>{item.diy}</span>
                </div>
              </div>
              <div className="p-4 border-l border-gray-700">
                <div className="flex items-center gap-3 text-white">
                  <Check className="w-5 h-5 text-sage flex-shrink-0" />
                  <span className={item.highlight ? 'text-gold font-medium' : ''}>{item.us}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <a
            href="#packages"
            className="inline-block px-8 py-4 bg-gold text-gray-900 font-semibold rounded-full hover:bg-gold/90 transition-colors"
          >
            See Retreat Packages
          </a>
        </motion.div>
      </div>
    </section>
  );
}