'use client';

import { motion } from 'framer-motion';
import { FiCode, FiPenTool, FiBriefcase, FiUsers } from 'react-icons/fi';

const useCases = [
  {
    icon: FiCode,
    title: 'Freelance Developers',
    description: 'Bill clients for projects and track multiple revenue streams',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: FiPenTool,
    title: 'Designers & Creatives',
    description: 'Professional invoices that match your brand aesthetic',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: FiBriefcase,
    title: 'Consultants',
    description: 'Manage retainer agreements and hourly billing with ease',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: FiUsers,
    title: 'Small Agencies',
    description: 'Coordinate team billing and client management in one place',
    color: 'from-emerald-500 to-green-500',
  },
];

export function UseCases() {
  return (
    <section className="py-16 px-6 bg-violet-50/30 dark:bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            Built for professionals
          </h2>
          <p className="text-lg md:text-xl text-default-600 dark:text-default-400 max-w-2xl mx-auto">
            Whether you're a freelancer or running an agency, we've got you covered
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white dark:bg-default-50 rounded-2xl p-8 border border-default-200 dark:border-default-800 hover:border-violet-300 dark:hover:border-violet-700 transition-all hover:shadow-lg">
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${useCase.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                    <useCase.icon className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-foreground dark:text-white">
                      {useCase.title}
                    </h3>
                    <p className="text-default-600 dark:text-default-400 leading-relaxed">
                      {useCase.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
