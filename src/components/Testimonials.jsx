import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "I tried setting up OpenClaw myself three times and gave up each time. In Bali, I had it running on day 3—and it's now my daily assistant for everything.",
    author: 'Marcus Chen',
    role: 'Crypto Trader',
    location: 'Singapore',
  },
  {
    quote: "The Mac Mini Bundle was worth every penny. I literally walked away with a working AI that manages my calendar, tracks my portfolios, and sends me daily briefings.",
    author: 'Sarah Williams',
    role: 'Product Manager',
    location: 'London',
  },
  {
    quote: "Having experts on-site made all the difference. Every question I had was answered immediately. The security hardening alone saved me weeks of research.",
    author: 'David Park',
    role: 'Software Engineer',
    location: 'Seoul',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-sage/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            className="text-terracotta text-sm font-semibold uppercase tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Testimonials
          </motion.span>

          <motion.h2
            className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            What Past Attendees Say
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              className="bg-white rounded-2xl p-8 shadow-sm relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
            >
              <Quote className="w-10 h-10 text-sage/30 mb-4" />
              <p className="text-gray-700 text-lg leading-relaxed mb-6">"{testimonial.quote}"</p>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.role} • {testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}