import { motion } from 'framer-motion';
import {
  Download,
  MessageSquare,
  Mail,
  Wrench,
  Shield,
  Workflow,
  Rocket,
} from 'lucide-react';

const curriculum = [
  {
    day: 1,
    title: 'Installation & Configuration',
    description: 'Set up your Mac Mini, install OpenClaw core, configure base settings, and establish secure access.',
    icon: Download,
    color: 'bg-terracotta/10 text-terracotta',
  },
  {
    day: 2,
    title: 'WhatsApp & Telegram Integration',
    description: 'Connect your messaging apps to communicate with your agent naturally from anywhere.',
    icon: MessageSquare,
    color: 'bg-sage/10 text-sage',
  },
  {
    day: 3,
    title: 'Calendar & Email Setup',
    description: 'Integrate Google Calendar, Outlook, and email for intelligent scheduling and notifications.',
    icon: Mail,
    color: 'bg-gold/10 text-gold',
  },
  {
    day: 4,
    title: 'Custom Skills Development',
    description: 'Build personalized skills for crypto tracking, news monitoring, research, and more.',
    icon: Wrench,
    color: 'bg-terracotta/10 text-terracotta',
  },
  {
    day: 5,
    title: 'Security Hardening',
    description: 'Audit configurations, set up VPN access, encrypt sensitive data, and establish backup routines.',
    icon: Shield,
    color: 'bg-sage/10 text-sage',
  },
  {
    day: 6,
    title: 'Autonomous Workflows',
    description: 'Create automated routines that run without prompting—daily briefings, monitoring, alerts.',
    icon: Workflow,
    color: 'bg-gold/10 text-gold',
  },
  {
    day: 7,
    title: 'Deployment & Testing',
    description: 'Final testing, documentation review, Q&A session, and celebration dinner in Ubud.',
    icon: Rocket,
    color: 'bg-terracotta/10 text-terracotta',
  },
];

export default function Curriculum() {
  return (
    <section id="curriculum" className="py-24 bg-cream">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            className="text-terracotta text-sm font-semibold uppercase tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            7-Day Program
          </motion.span>

          <motion.h2
            className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            The Curriculum
          </motion.h2>

          <motion.p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Each day builds on the last. By the end of the week, you'll have a fully
            operational AI assistant tailored to your life.
          </motion.p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gray-200 hidden md:block"></div>

          <div className="space-y-8">
            {curriculum.map((item, index) => (
              <motion.div
                key={item.day}
                className="relative flex flex-col md:flex-row gap-6"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
              >
                {/* Day marker */}
                <div className="flex items-center gap-4 md:w-32 flex-shrink-0">
                  <div className={`w-16 h-16 rounded-xl ${item.color} flex flex-col items-center justify-center flex-shrink-0 z-10`}>
                    <span className="text-xs font-semibold uppercase">Day</span>
                    <span className="text-2xl font-bold">{item.day}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <item.icon className={`w-5 h-5 ${item.color.split(' ')[1]}`} />
                    <h3 className="font-serif text-xl font-semibold text-gray-900">{item.title}</h3>
                  </div>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}