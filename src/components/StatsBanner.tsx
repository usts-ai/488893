import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '../data/mockData';

const StatsBanner: React.FC = () => {
  return (
    <section className="relative -mt-16 z-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}
              className="bg-white rounded-2xl p-6 sm:p-8 text-center shadow-xl shadow-black/5 border border-[#D2B48C]/20"
            >
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#355E3B] mb-2">
                {stat.value}
              </div>
              <div className="text-sm sm:text-base text-[#7D7D7D]">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StatsBanner;
