'use client';

import { motion } from 'framer-motion';
import { SignInButton } from '@/components/sign-in-button';

export function FinalCTA() {
  return (
    <section className="py-16 pb-24 px-6 bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Ready to get started?
          </h2>
          <p className="text-lg md:text-xl text-default-600 dark:text-default-400 mb-12 max-w-2xl mx-auto">
            Sign in with Google and create your first invoice in minutes.
          </p>
          <SignInButton />
        </motion.div>
      </div>
    </section>
  );
}
