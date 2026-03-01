'use client';

import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

function AnimatedCounter({ value, suffix = '', duration = 2 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 90
  });
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [motionValue, isInView, value]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toLocaleString() + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export function StatsCounter() {
  const stats = [
    {
      value: 50000,
      suffix: '+',
      label: 'Active Users',
      gradient: 'from-violet-600 via-violet-500 to-purple-600',
      darkGradient: 'dark:from-violet-400 dark:via-violet-300 dark:to-purple-400',
      icon: '👥'
    },
    {
      value: 2000000,
      suffix: '+',
      label: 'Invoices Created',
      gradient: 'from-blue-600 via-cyan-500 to-cyan-600',
      darkGradient: 'dark:from-blue-400 dark:via-cyan-300 dark:to-cyan-400',
      icon: '📄'
    },
    {
      value: 150,
      suffix: '+',
      label: 'Countries',
      gradient: 'from-emerald-600 via-green-500 to-teal-600',
      darkGradient: 'dark:from-emerald-400 dark:via-green-300 dark:to-teal-400',
      icon: '🌍'
    },
    {
      value: 99.9,
      suffix: '%',
      label: 'Uptime',
      gradient: 'from-orange-600 via-amber-500 to-yellow-600',
      darkGradient: 'dark:from-orange-400 dark:via-amber-300 dark:to-yellow-400',
      icon: '⚡'
    }
  ];

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      {/* Premium Background Layers */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/5 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-indigo-500/5" />
      </div>

      {/* Floating Accent Elements */}
      <motion.div
        className="absolute top-1/2 left-10 w-72 h-72 bg-gradient-to-br from-violet-400/10 to-purple-400/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/3 right-10 w-80 h-80 bg-gradient-to-br from-indigo-400/10 to-blue-400/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                delay: index * 0.12,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="relative group"
            >
              {/* Premium Card Container */}
              <motion.div
                className="relative p-8 rounded-3xl bg-gradient-to-br from-white/60 to-white/30 dark:from-default-100/40 dark:to-default-100/20 backdrop-blur-xl border border-white/40 dark:border-default-200/30 shadow-xl hover:shadow-2xl transition-all duration-500"
                whileHover={{
                  y: -8,
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 400, damping: 25 }
                }}
              >
                {/* Gradient Glow on Hover */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10`} />

                {/* Icon */}
                <motion.div
                  className="text-5xl mb-4 filter drop-shadow-lg"
                  whileHover={{ scale: 1.2, rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {stat.icon}
                </motion.div>

                {/* Number with Premium Typography */}
                <motion.div
                  className={`text-5xl md:text-6xl lg:text-7xl font-black mb-4 bg-gradient-to-r ${stat.gradient} ${stat.darkGradient} bg-clip-text text-transparent drop-shadow-2xl`}
                  whileHover={{ scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </motion.div>

                {/* Label with Enhanced Spacing */}
                <div className="text-base md:text-lg font-bold text-default-700 dark:text-default-300 group-hover:text-foreground dark:group-hover:text-white transition-colors mb-4">
                  {stat.label}
                </div>

                {/* Premium Decorative Line */}
                <motion.div
                  className={`h-1.5 w-full rounded-full bg-gradient-to-r ${stat.gradient} ${stat.darkGradient} shadow-lg`}
                  initial={{ scaleX: 0, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.12 + 0.4,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                />

                {/* Shimmer Effect on Hover */}
                <motion.div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100"
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>

              {/* 3D Depth Shadow */}
              <div
                className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${stat.gradient} opacity-20 blur-2xl -z-20 scale-95 group-hover:scale-100 transition-transform duration-500`}
              />
            </motion.div>
          ))}
        </div>

        {/* Premium Divider Line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 h-px w-full bg-gradient-to-r from-transparent via-default-300 dark:via-default-200 to-transparent"
        />
      </div>
    </section>
  );
}
