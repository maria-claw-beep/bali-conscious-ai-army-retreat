import { motion } from 'framer-motion';
import {
  Newspaper,
  MessageCircle,
  Calendar,
  FolderKanban,
  Search,
  Clock,
  GraduationCap,
  Lock,
} from 'lucide-react';

const benefits = [
  {
    icon: Newspaper,
    title: 'Daily Briefings',
    description: 'Wake up to curated crypto prices, news summaries, and your calendar overview delivered via WhatsApp or Telegram.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp & Telegram Integration',
    description: 'Chat with your AI naturally through your favorite messaging apps. Ask questions, get updates, or delegate tasks on the go.',
  },
  {
    icon: Calendar,
    title: 'Calendar Management',
    description: 'Your agent monitors your calendar, sends reminders, reschedules conflicts, and even prepares you for meetings with context.',
  },
  {
    icon: FolderKanban,
    title: 'Project Monitoring',
    description: 'Track GitHub repos, monitor deployments, get alerts when issues arise—all automated and summarized for you.',
  },
  {
    icon: Search,
    title: 'Automated Research',
    description: 'Need market analysis, competitor research, or topic summaries? Your agent conducts deep research and delivers insights.',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Your agent never sleeps. It monitors, processes, and acts around the clock so you don\'t have to.',
  },
  {
    icon: GraduationCap,
    title: 'Continuous Learning',
    description: 'The more you interact, the better it understands your preferences, workflows, and decision-making style.',
  },
  {
    icon: Lock,
    title: 'Privacy-Focused',
    description: 'Your data never leaves your hardware. No cloud dependencies, no data harvesting, complete sovereignty.',
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-sand/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            className="text-terracotta text-sm font-semibold uppercase tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Capabilities
          </motion.span>

          <motion.h2
            className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            What Your Agent Can Do
          </motion.h2>

          <motion.p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            OpenClaw isn\'t just a chatbot—it\'s a fully autonomous assistant that integrates
            with your entire digital life.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -5 }}
            >
              <div className="w-14 h-14 bg-sage/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sage/20 transition-colors">
                <benefit.icon className="w-7 h-7 text-sage" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}