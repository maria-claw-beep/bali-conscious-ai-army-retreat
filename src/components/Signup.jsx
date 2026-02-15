import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

export default function Signup() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    package: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="signup" className="py-24 bg-sage/10">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <CheckCircle className="w-20 h-20 text-sage mx-auto mb-6" />
            <h2 className="font-serif text-4xl font-bold text-gray-900 mb-4">
              You're on the List!
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Thank you for your interest. We'll be in touch within 24 hours with next steps
              and payment information to secure your spot.
            </p>
            <a
              href="mailto:retreat@openclaw.io"
              className="text-terracotta font-medium hover:underline"
            >
              retreat@openclaw.io
            </a>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="signup" className="py-24 bg-sage/10">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.span
            className="text-terracotta text-sm font-semibold uppercase tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Reserve Your Spot
          </motion.span>

          <motion.h2
            className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Join Us in Bali
          </motion.h2>

          <motion.p
            className="text-lg text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Spots are limited to 8 attendees. Reserve yours today.
          </motion.p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl p-8 shadow-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-terracotta focus:border-terracotta outline-none transition-all"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-terracotta focus:border-terracotta outline-none transition-all"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="package" className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Package
              </label>
              <select
                id="package"
                required
                value={formData.package}
                onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-terracotta focus:border-terracotta outline-none transition-all"
              >
                <option value="">Select a package</option>
                <option value="essential">Essential ($2,997)</option>
                <option value="elevate">Elevate ($4,997)</option>
                <option value="bundle">Mac Mini Bundle ($8,997)</option>
                <option value="creator">Conscious Creator ($12,997)</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Questions or Notes (Optional)
              </label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-terracotta focus:border-terracotta outline-none transition-all resize-none"
                placeholder="Tell us about your goals or ask any questions..."
              />
            </div>

            <motion.button
              type="submit"
              className="w-full py-4 bg-terracotta text-white font-semibold rounded-lg hover:bg-terracotta/90 transition-colors flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Send className="w-5 h-5" />
              Reserve My Spot
            </motion.button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            No payment required now. We'll contact you to complete your reservation.
          </p>
        </motion.form>
      </div>
    </section>
  );
}