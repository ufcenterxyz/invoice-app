'use client';

import { motion } from 'framer-motion';

export function SectionDivider() {
  return (
    <div className="relative py-8 overflow-hidden bg-white dark:bg-black">
      {/* Gradient Line */}
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent"
        />
      </div>

      {/* Decorative Elements */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-2 h-2 bg-violet-600 dark:bg-violet-400 rounded-full"
        />
      </div>
    </div>
  );
}
