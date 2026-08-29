import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../data/mockData';

const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="temoignages" className="py-20 sm:py-28 bg-[#F5F0EB] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#D2B48C]/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#4A90E2] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Témoignages
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-4">
            Ils nous font confiance
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-black/5 border border-[#D2B48C]/20"
              >
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-[#FFD700]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-lg sm:text-xl text-[#1a1a1a] leading-relaxed mb-8">
                  &laquo;&nbsp;{testimonials[active].text}&nbsp;&raquo;
                </blockquote>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[active].avatar}
                    alt={testimonials[active].name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-[#D2B48C]"
                  />
                  <div>
                    <div className="font-semibold text-[#1a1a1a]">{testimonials[active].name}</div>
                    <div className="text-[#7D7D7D] text-sm">{testimonials[active].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-3 mt-6 justify-center lg:justify-start">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active === i ? 'w-8 bg-[#355E3B]' : 'w-2 bg-[#D2B48C]/50 hover:bg-[#D2B48C]'
                  }`}
                  aria-label={`Témoignage ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {testimonials.map((t, i) => (
              <motion.button
                key={t.id}
                onClick={() => setActive(i)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`p-4 sm:p-6 rounded-2xl text-left transition-all duration-300 ${
                  active === i
                    ? 'bg-[#355E3B] text-white shadow-lg'
                    : 'bg-white text-[#1a1a1a] hover:shadow-md border border-[#D2B48C]/20'
                }`}
              >
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover mb-3"
                />
                <div className="font-semibold text-sm">{t.name}</div>
                <div className={`text-xs mt-1 ${active === i ? 'text-white/70' : 'text-[#7D7D7D]'}`}>
                  {t.role.split(',')[0]}
                </div>
              </motion.button>
            ))}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="col-span-2 p-6 rounded-2xl bg-gradient-to-br from-[#355E3B] to-[#4A90E2] text-white text-center"
            >
              <div className="text-3xl font-bold mb-1">4.8/5</div>
              <div className="text-white/80 text-sm">Note moyenne sur 2 400+ avis</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
