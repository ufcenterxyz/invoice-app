'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { SignInButton } from '@/components/sign-in-button';
import { FiCheck } from 'react-icons/fi';
import { useRef } from 'react';

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const { scrollYProgress: cardScrollProgress } = useScroll({
    target: cardRef,
    offset: ["start 0.8", "center 0.5", "end 0.2"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const cardScale = useTransform(cardScrollProgress, [0, 0.5, 1], [0.9, 1.02, 0.9]);
  const cardOpacity = useTransform(cardScrollProgress, [0, 0.5, 1], [0.7, 1, 0.7]);
  const glowOpacity = useTransform(cardScrollProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center px-6 pt-16 pb-12 overflow-hidden bg-white dark:bg-black">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.12), transparent 50%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Soft Gradient Blobs - Glassmorphism */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large blob - top left */}
        <motion.div
          className="absolute top-0 left-0 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{
            x: [-100, -50, -100],
            y: [-100, -50, -100],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Medium blob - top right */}
        <motion.div
          className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.06) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }}
          animate={{
            x: [100, 50, 100],
            y: [-50, 0, -50],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Large blob - center */}
        <motion.div
          className="absolute top-1/3 left-1/4 w-[700px] h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.07) 0%, transparent 70%)',
            filter: 'blur(70px)',
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Medium blob - bottom left */}
        <motion.div
          className="absolute bottom-0 left-10 w-[650px] h-[650px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(147, 51, 234, 0.05) 0%, transparent 70%)',
            filter: 'blur(55px)',
          }}
          animate={{
            x: [-50, 0, -50],
            y: [100, 50, 100],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Small blob - bottom right */}
        <motion.div
          className="absolute bottom-20 right-20 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(124, 58, 237, 0.06) 0%, transparent 70%)',
            filter: 'blur(45px)',
          }}
          animate={{
            x: [50, 0, 50],
            y: [50, 100, 50],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          style={{ y, opacity }}
          className="max-w-5xl mx-auto text-center"
        >
          {/* Main Headline with Gradient Animation */}
          <motion.h1
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 relative"
          >
            <motion.span
              className="inline-block"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="text-foreground dark:text-white">Invoice</span>
            </motion.span>
            <br />
            <motion.span
              className="inline-block relative"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.span
                className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 dark:from-violet-400 dark:via-purple-400 dark:to-indigo-400 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['0%', '100%', '0%'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  backgroundSize: '200% auto',
                }}
              >
                Made Simple
              </motion.span>
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl lg:text-2xl text-default-600 dark:text-default-400 mb-10 max-w-3xl mx-auto font-normal leading-relaxed"
          >
            Professional invoicing for modern businesses. Create, send, and track invoices in minutes.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center items-center mb-12"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <SignInButton />
            </motion.div>
          </motion.div>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 text-sm"
          >
            {['No credit card required', 'Free to start', 'Cancel anytime'].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-md border border-default-200 dark:border-default-800 shadow-sm"
              >
                <FiCheck className="text-violet-600 dark:text-violet-400" size={16} />
                <span className="font-medium text-default-700 dark:text-default-300">{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Visual Preview - More Compact */}
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 mb-20 max-w-4xl mx-auto"
        >
          <motion.div
            className="relative"
            style={{
              scale: cardScale,
              opacity: cardOpacity,
            }}
            whileHover={{ y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {/* Glow Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-violet-500/20 via-purple-500/20 to-indigo-500/20 blur-3xl rounded-3xl"
              style={{
                opacity: glowOpacity,
              }}
            />

            {/* Main Preview Card */}
            <div className="relative bg-white dark:bg-default-50 rounded-2xl shadow-2xl border border-default-200 dark:border-default-800 p-8 md:p-10 overflow-hidden">
              {/* Animated Background Pattern */}
              <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
                <motion.div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, #8b5cf6 0px, #8b5cf6 1px, transparent 1px, transparent 20px)',
                  }}
                  animate={{
                    x: [0, 20, 0],
                    y: [0, 20, 0],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              </div>

              {/* Invoice Preview */}
              <div className="space-y-6 relative z-10">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <motion.div
                    className="w-14 h-14 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl"
                    whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="text-right">
                    <div className="text-xl md:text-2xl font-bold text-foreground dark:text-white">INVOICE</div>
                    <div className="text-sm text-default-500">#INV-0001</div>
                  </div>
                </div>

                {/* Info Section */}
                <div className="grid grid-cols-2 gap-6">
                  {['FROM', 'TO'].map((label) => (
                    <div key={label}>
                      <div className="text-xs text-default-500 font-semibold mb-2">{label}</div>
                      <div className="space-y-1.5">
                        {[32, 28, 36].map((w, i) => (
                          <motion.div
                            key={i}
                            className={`h-2.5 bg-default-200 dark:bg-default-800 rounded`}
                            style={{ width: `${w * 3}px` }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 0.8 + i * 0.1 }}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Items */}
                <div className="space-y-3 pt-4">
                  <div className="flex justify-between pb-2 border-b border-default-200 dark:border-default-800">
                    <span className="text-xs text-default-500 font-bold">DESCRIPTION</span>
                    <span className="text-xs text-default-500 font-bold">AMOUNT</span>
                  </div>
                  {[48, 40, 52].map((w, i) => (
                    <motion.div
                      key={i}
                      className="flex justify-between items-center"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + i * 0.1 }}
                    >
                      <div className={`h-2.5 bg-default-200 dark:bg-default-800 rounded`} style={{ width: `${w * 3}px` }} />
                      <div className="h-2.5 w-16 bg-default-200 dark:bg-default-800 rounded" />
                    </motion.div>
                  ))}
                </div>

                {/* Total */}
                <motion.div
                  className="pt-4 border-t-2 border-default-300 dark:border-default-700"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3 }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-base md:text-lg font-bold text-foreground dark:text-white">TOTAL</span>
                    <motion.span
                      className="text-2xl md:text-3xl font-black bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400 bg-clip-text text-transparent"
                      whileHover={{ scale: 1.1 }}
                    >
                      $2,450.00
                    </motion.span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              className="absolute -top-4 -right-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white px-5 py-2.5 rounded-xl shadow-xl font-bold text-sm"
              animate={{
                y: [0, -8, 0],
                rotate: [0, 5, 0, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{ scale: 1.1, rotate: 10 }}
            >
              ✓ Paid
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
