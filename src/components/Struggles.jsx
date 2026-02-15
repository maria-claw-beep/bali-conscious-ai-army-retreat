import { motion } from 'framer-motion';
import { AlertTriangle, ShieldAlert, Clock, HelpCircle } from 'lucide-react';

const struggles = [
  {
    icon: AlertTriangle,
    title: 'Technical Complexity',
    description: 'Docker containers, API keys, environment variables, reverse proxies—the learning curve is steep and documentation is scattered.',
  },
  {
    icon: ShieldAlert,
    title: 'Security Risks',
    description: 'One misconfigured port, one exposed API key, and your personal data is compromised. DIY setups are vulnerable without proper hardening.',
  },
  {
    icon: Clock,
    title: 'Weeks of Trial & Error',
    description: 'Expect to spend 40+ hours troubleshooting, reading forums, and restarting from scratch before you have something functional.',
  },
  {
    icon: HelpCircle,
    title: 'No Guidance',
    description: 'When you hit a wall (and you will), you\'re left searching GitHub issues and Reddit posts for answers that may not exist.',
  },
];

export default function Struggles() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            className="text-terracotta text-sm font-semibold uppercase tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            The Reality Check
          </motion.span>

          <motion.h2
            className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Why DIY Setup Fails
          </motion.h2>

          <motion.p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            We've been there. The promise of a personal AI agent is compelling, but
            the reality of setting one up is frustrating, time-consuming, and risky.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {struggles.map((struggle, index) => (
            <motion.div
              key={struggle.title}
              className="flex gap-6 p-6 bg-cream rounded-2xl border border-gray-100"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
            >
              <div className="w-14 h-14 bg-terracotta/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <struggle.icon className="w-7 h-7 text-terracotta" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-gray-900 mb-2">
                  {struggle.title}
                </h3>
                <p className="text-gray-600">{struggle.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}