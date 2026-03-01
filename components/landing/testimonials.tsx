'use client';

import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Freelance Designer',
    company: 'Design Studio',
    content: 'This platform transformed how I handle invoicing. What used to take hours now takes minutes. The PDF exports are absolutely stunning!',
    rating: 5,
    avatar: 'from-violet-500 to-purple-500'
  },
  {
    name: 'Michael Rodriguez',
    role: 'CEO',
    company: 'Tech Startup Inc.',
    content: 'Outstanding invoice management system. The multi-currency support is a game-changer for our global clients. Highly recommended!',
    rating: 5,
    avatar: 'from-blue-500 to-cyan-500'
  },
  {
    name: 'Emma Thompson',
    role: 'Business Owner',
    company: 'Consulting Group',
    content: 'Clean, intuitive, and powerful. Getting paid has never been easier. The customer management features are exactly what we needed.',
    rating: 5,
    avatar: 'from-emerald-500 to-green-500'
  },
  {
    name: 'David Kim',
    role: 'Freelance Developer',
    company: 'DevWorks',
    content: 'I\'ve tried many invoicing tools, but this one stands out. The interface is beautiful and the features are comprehensive.',
    rating: 5,
    avatar: 'from-orange-500 to-red-500'
  },
  {
    name: 'Lisa Anderson',
    role: 'Marketing Director',
    company: 'Creative Agency',
    content: 'Perfect for agencies! Managing multiple clients and projects is seamless. The analytics dashboard provides invaluable insights.',
    rating: 5,
    avatar: 'from-pink-500 to-rose-500'
  },
  {
    name: 'James Wilson',
    role: 'Consultant',
    company: 'Strategy Partners',
    content: 'Professional, reliable, and fast. This tool has significantly improved our billing workflow and cash flow management.',
    rating: 5,
    avatar: 'from-indigo-500 to-purple-500'
  }
];

export function Testimonials() {
  return (
    <section className="py-32 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 via-purple-500/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            Loved by <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">thousands</span>
          </h2>
          <p className="text-xl text-default-600 max-w-2xl mx-auto">
            See what our customers have to say about their experience
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                delay: index * 0.1,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-8 bg-gradient-to-br from-white/80 to-white/50 dark:from-default-100/80 dark:to-default-100/50 backdrop-blur-2xl rounded-3xl border border-white/30 hover:border-white/50 transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                </svg>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + i * 0.05 }}
                  >
                    <FiStar className="fill-yellow-500 text-yellow-500" size={20} />
                  </motion.div>
                ))}
              </div>

              {/* Content */}
              <p className="text-base md:text-lg text-default-700 leading-relaxed mb-8 relative z-10">
                {testimonial.content}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.avatar} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-bold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-default-600">
                    {testimonial.role} · {testimonial.company}
                  </div>
                </div>
              </div>

              {/* Glow Effect */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${testimonial.avatar} opacity-0 group-hover:opacity-5 blur-2xl transition-opacity -z-10`} />
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16 pt-16 border-t border-default-200"
        >
          <p className="text-default-600 text-lg mb-4">Join thousands of satisfied customers</p>
          <div className="flex items-center justify-center gap-2 text-4xl font-black">
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              2,000+
            </span>
            <span className="text-default-600">5-star reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
