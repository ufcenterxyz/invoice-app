'use client';

import { motion } from 'framer-motion';
import {
  FiFileText,
  FiUsers,
  FiDollarSign,
  FiDownload,
  FiShield,
  FiZap,
} from 'react-icons/fi';

const features = [
  {
    icon: FiFileText,
    title: 'Smart Invoice Builder',
    description: 'Create professional invoices with our intuitive builder.',
  },
  {
    icon: FiUsers,
    title: 'Customer Management',
    description: 'Keep track of all your clients in one place.',
  },
  {
    icon: FiDollarSign,
    title: 'Multi-Currency',
    description: 'Support for 150+ currencies with live exchange rates.',
  },
  {
    icon: FiDownload,
    title: 'PDF Export',
    description: 'Download beautiful PDFs with your branding.',
  },
  {
    icon: FiShield,
    title: 'Secure & Private',
    description: 'Your data is encrypted and protected.',
  },
  {
    icon: FiZap,
    title: 'Lightning Fast',
    description: 'Optimized for speed and performance.',
  },
];

export function FeaturesGrid() {
  return (
    <section className="relative py-16 px-6 bg-white dark:bg-black">
      {/* Gradient Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-50/30 to-transparent dark:via-violet-950/20" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            Everything you need
          </h2>
          <p className="text-lg md:text-xl text-default-600 dark:text-default-400 max-w-2xl mx-auto">
            Powerful features to streamline your invoicing workflow
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center group-hover:bg-violet-200 dark:group-hover:bg-violet-900/50 transition-colors">
                    <feature.icon className="text-violet-600 dark:text-violet-400" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2 text-foreground dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-default-600 dark:text-default-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
