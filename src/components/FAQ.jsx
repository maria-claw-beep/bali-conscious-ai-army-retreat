import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is OpenClaw exactly?',
    answer: 'OpenClaw is an open-source AI agent platform that runs on your own hardware. Unlike ChatGPT or cloud assistants, your data never leaves your machine. It can integrate with WhatsApp, Telegram, your calendar, email, and more to become a truly personal assistant.',
  },
  {
    question: 'Do I need technical experience?',
    answer: "Not at all. That\'s exactly why this retreat exists. We handle the complex setup while teaching you the essentials. Whether you're a complete beginner or a seasoned developer, you'll leave with a working system.",
  },
  {
    question: 'What hardware is required?',
    answer: 'OpenClaw runs best on a Mac Mini M2 or better. If you choose the Mac Mini Bundle or Conscious Creator package, we provide the hardware. For Essential and Elevate, you\'ll need to bring your own Mac Mini (M1 or newer recommended).',
  },
  {
    question: 'Is my data really private?',
    answer: 'Absolutely. OpenClaw runs entirely on your hardware. Your conversations, calendar data, and integrations stay local. We use local LLMs where possible, and any cloud APIs (like OpenAI) are optional and configurable.',
  },
  {
    question: 'What integrations are included?',
    answer: 'We set up WhatsApp, Telegram, Google Calendar, Outlook, Gmail, and basic web search during the retreat. Additional integrations like GitHub, Notion, crypto APIs, and custom services are covered in higher-tier packages.',
  },
  {
    question: 'Where in Bali is the retreat?',
    answer: 'We host in a private villa in Ubud, surrounded by rice terraces and jungle. Accommodation, meals, and airport transfers are included in all packages. The villa has high-speed fiber internet essential for the setup process.',
  },
  {
    question: 'What happens after the retreat?',
    answer: 'You leave with a fully functional OpenClaw instance running on your hardware. Support packages vary: Essential includes 30 days, Elevate and Mac Mini Bundle include 6 months, and Conscious Creator includes a full year of support.',
  },
  {
    question: 'Can I get a refund if I change my mind?',
    answer: 'We offer full refunds up to 60 days before the retreat. Within 60 days, we can transfer your spot to a future retreat date. No refunds within 30 days of the retreat start date.',
  },
  {
    question: 'How many people attend each retreat?',
    answer: 'We keep groups intimate—maximum 8 attendees—to ensure everyone gets personalized attention. This allows our team to work closely with each participant on their specific setup needs.',
  },
  {
    question: 'Will this work with my existing tools?',
    answer: 'Almost certainly. OpenClaw integrates with most popular services via APIs. During the retreat, we\'ll configure it to work with your specific stack—whether that\'s Google Workspace, Notion, Slack, crypto exchanges, or custom services.',
  },
];

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <motion.div
      className="border-b border-gray-200 last:border-0"
      initial={false}
    >
      <button
        className="w-full py-6 flex items-center justify-between text-left"
        onClick={onClick}
      >
        <span className="font-serif text-lg font-semibold text-gray-900 pr-8">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            className="text-terracotta text-sm font-semibold uppercase tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            FAQ
          </motion.span>

          <motion.h2
            className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Common Questions
          </motion.h2>
        </div>

        <motion.div
          className="bg-cream rounded-2xl p-6 md:p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}