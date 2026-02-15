import { motion } from 'framer-motion';
import { Mail, MapPin, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <motion.h3
              className="font-serif text-2xl font-bold text-gold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              OpenClaw Retreat
            </motion.h3>
            <p className="text-gray-400 max-w-md">
              Seven days in paradise to set up your personal AI agent. Leave with OpenClaw
              running on your hardware, ready to transform your daily workflow.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#what-is" className="text-gray-400 hover:text-gold transition-colors">What is OpenClaw</a></li>
              <li><a href="#benefits" className="text-gray-400 hover:text-gold transition-colors">Benefits</a></li>
              <li><a href="#curriculum" className="text-gray-400 hover:text-gold transition-colors">Curriculum</a></li>
              <li><a href="#packages" className="text-gray-400 hover:text-gold transition-colors">Packages</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-gold transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4" />
                <a href="mailto:retreat@openclaw.io" className="hover:text-gold transition-colors">retreat@openclaw.io</a>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                Ubud, Bali, Indonesia
              </li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 OpenClaw Retreat. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}