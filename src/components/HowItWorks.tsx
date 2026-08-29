import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Décrivez votre projet',
    description: 'Indiquez vos besoins, votre budget et votre localisation en quelques minutes.',
    image: 'https://images.unsplash.com/photo-1454165804603-c0570578910d?w=600&h=400&fit=crop',
  },
  {
    number: '02',
    title: 'Comparez les profils',
    description: 'Consultez les avis, portfolios et disponibilités des artisans qualifiés.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
  },
  {
    number: '03',
    title: 'Échangez et planifiez',
    description: 'Utilisez la messagerie intégrée pour discuter et obtenir un devis personnalisé.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop',
  },
  {
    number: '04',
    title: 'Réalisez en confiance',
    description: 'Suivez l\'avancement et payez en toute sécurité à chaque étape validée.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section id="processus" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="text-[#355E3B] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Comment ça marche
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-4">
            Simple, rapide, efficace
          </h2>
          <p className="text-[#7D7D7D] text-lg max-w-2xl mx-auto">
            De la recherche à la réalisation, chaque étape est pensée pour vous faire gagner du temps.
          </p>
        </motion.div>

        <div className="space-y-16 sm:space-y-24">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${
                i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } items-center gap-8 lg:gap-16`}
            >
              <div className="flex-1 w-full">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/10 aspect-[4/3]"
                >
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#355E3B]/40 to-transparent" />
                  <div className="absolute top-6 left-6">
                    <span className="text-6xl sm:text-7xl font-black text-white/20">
                      {step.number}
                    </span>
                  </div>
                </motion.div>
              </div>

              <div className="flex-1 w-full">
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <span className="inline-block px-4 py-1.5 bg-[#D2B48C]/20 text-[#355E3B] text-sm font-semibold rounded-full mb-4">
                    Étape {step.number}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4">
                    {step.title}
                  </h3>
                  <p className="text-[#7D7D7D] text-lg leading-relaxed mb-6">
                    {step.description}
                  </p>
                  <motion.div
                    className="h-1 bg-[#F5F0EB] rounded-full overflow-hidden"
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(i + 1) * 25}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-[#355E3B] to-[#4A90E2] rounded-full"
                    />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
