'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

const faqs = [
  {
    question: 'Is it really free?',
    answer: 'Yes! You can create and send unlimited invoices for free. No credit card required to get started.',
  },
  {
    question: 'Do I need to install anything?',
    answer: 'No installation needed. It works directly in your browser on any device.',
  },
  {
    question: 'Can I customize my invoices?',
    answer: 'Yes! Add your logo and company details to personalize your invoices.',
  },
  {
    question: 'How do I get paid?',
    answer: 'Include your payment details on the invoice. Clients can pay via bank transfer, PayPal, or any method you specify.',
  },
  {
    question: 'Can I track payment status?',
    answer: 'Yes! Mark invoices as paid, pending, or overdue. Get a clear overview of your finances.',
  },
  {
    question: 'What file formats are supported?',
    answer: 'Export your invoices as professional PDF files, ready to send to clients.',
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="border-b border-default-200 dark:border-default-800 last:border-0"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg font-bold text-foreground dark:text-white pr-8 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <FiChevronDown className="text-default-500" size={24} />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-default-600 dark:text-default-400 leading-relaxed">
          {faq.answer}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function FAQ() {
  return (
    <section className="py-16 px-6 bg-white dark:bg-black">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            Frequently asked questions
          </h2>
          <p className="text-lg md:text-xl text-default-600 dark:text-default-400">
            Everything you need to know
          </p>
        </motion.div>

        <div className="bg-white dark:bg-default-50 rounded-2xl border border-default-200 dark:border-default-800 p-6 md:p-8">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
