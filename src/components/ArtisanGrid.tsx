import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { categories, artisans } from '../data/mockData';

const ArtisanGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? artisans
      : artisans.filter((a) => {
          const cat = categories.find((c) => c.id === activeCategory);
          return cat && a.trade.toLowerCase().includes(cat.label.toLowerCase().slice(0, 4));
        });

  return (
    <section id="artisans" className="py-20 sm:py-28 bg-[#F5F0EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#4A90E2] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Nos artisans
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-4">
            Des experts près de chez vous
          </h2>
          <p className="text-[#7D7D7D] text-lg max-w-2xl mx-auto">
            Découvrez des professionnels passionnés, évalués et recommandés par notre communauté.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === 'all'
                ? 'bg-[#355E3B] text-white shadow-lg shadow-[#355E3B]/30'
                : 'bg-white text-[#7D7D7D] hover:bg-[#355E3B]/10 border border-[#D2B48C]/30'
            }`}
          >
            Tous
          </motion.button>
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                activeCategory === cat.id
                  ? 'bg-[#355E3B] text-white shadow-lg shadow-[#355E3B]/30'
                  : 'bg-white text-[#7D7D7D] hover:bg-[#355E3B]/10 border border-[#D2B48C]/30'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((artisan, i) => (
              <motion.article
                key={artisan.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg shadow-black/5 border border-[#D2B48C]/10 cursor-pointer"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <motion.img
                    src={artisan.image}
                    alt={artisan.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
                        artisan.available
                          ? 'bg-[#4CAF50]/90 text-white'
                          : 'bg-[#7D7D7D]/90 text-white'
                      }`}
                    >
                      {artisan.available ? 'Disponible' : 'Occupé'}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white">{artisan.name}</h3>
                    <p className="text-white/80 text-sm">{artisan.trade}</p>
                  </div>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5 text-[#7D7D7D] text-sm">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {artisan.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-[#FFD700]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="font-semibold text-[#1a1a1a]">{artisan.rating}</span>
                      <span className="text-[#7D7D7D] text-sm">({artisan.reviews})</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {artisan.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-[#F5F0EB] text-[#355E3B] text-xs rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 bg-[#1a1a1a] text-white rounded-xl font-medium text-sm group-hover:bg-[#355E3B] transition-colors duration-300"
                  >
                    Voir le profil
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ArtisanGrid;
