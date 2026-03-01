'use client';

import { motion } from 'framer-motion';
import { FiLogIn, FiEdit, FiDownload } from 'react-icons/fi';

const steps = [
  {
    number: '01',
    icon: FiLogIn,
    title: 'Sign In',
    description: 'Connect with Google',
  },
  {
    number: '02',
    icon: FiEdit,
    title: 'Create',
    description: 'Build your invoice',
  },
  {
    number: '03',
    icon: FiDownload,
    title: 'Download',
    description: 'Export as PDF',
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 px-6 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            How it works
          </h2>
          <p className="text-lg md:text-xl text-default-600 dark:text-default-400">
            Get started in 3 simple steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-200 via-violet-300 to-violet-200 dark:from-violet-900 dark:via-violet-800 dark:to-violet-900" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="flex flex-col items-center text-center">
                {/* Icon Circle */}
                <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center mb-6 shadow-lg">
                  <step.icon className="text-white" size={32} />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white dark:bg-black border-2 border-violet-500 flex items-center justify-center text-xs font-black text-violet-600 dark:text-violet-400">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-default-600 dark:text-default-400">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
