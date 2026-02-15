import { motion } from 'framer-motion';
import { Terminal, Shield, Zap, Brain } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Always Learning',
    description: 'Adapts to your preferences and gets smarter over time',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'Your data stays on your hardware, never in the cloud',
  },
  {
    icon: Zap,
    title: 'Always On',
    description: 'Works 24/7, even while you sleep',
  },
];

export default function WhatIsOpenClaw() {
  return (
    <section id="what-is" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.span
              className="text-terracotta text-sm font-semibold uppercase tracking-wider"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              The Platform
            </motion.span>

            <motion.h2
              className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              What is OpenClaw?
            </motion.h2>

            <motion.p
              className="text-lg text-gray-600 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              OpenClaw is your personal AI agent that lives on your own hardware. Unlike cloud-based
              assistants that harvest your data, OpenClaw runs locally—giving you complete control
              and privacy.
            </motion.p>

            <motion.p
              className="text-lg text-gray-600 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              During this retreat, you'll set up your own instance of OpenClaw on a Mac Mini,
              configure it to your exact needs, and integrate it with your daily workflows.
              By the end of the week, you'll have a fully autonomous assistant working for you.
            </motion.p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className="w-12 h-12 bg-sage/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-sage" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-gray-900 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-gray-500 text-sm ml-2">openclaw-agent</span>
              </div>
              <div className="font-mono text-sm space-y-2">
                <div className="text-green-400">➜ ~ openclaw status</div>
                <div className="text-gray-300">✓ Agent running: active</div>
                <div className="text-gray-300">✓ WhatsApp: connected</div>
                <div className="text-gray-300">✓ Calendar: synced (3 events today)</div>
                <div className="text-gray-300">✓ Memory: 847 conversations stored</div>
                <div className="text-blue-400 mt-4">➜ ~ openclaw chat</div>
                <div className="text-gray-400">&gt; Good morning! Your 9am meeting with Sarah</div>
                <div className="text-gray-400">  was moved to 10:30am. Bitcoin is up 5.2%</div>
                <div className="text-gray-400">  since yesterday. I've summarized your top</div>
                <div className="text-gray-400">  3 news articles about AI regulation.</div>
                <div className="text-green-400 mt-2">➜ ~ _</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}