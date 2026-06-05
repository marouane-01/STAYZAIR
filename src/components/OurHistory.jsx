import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiHome, FiUsers, FiTrendingUp } from 'react-icons/fi';

const OurHistory = () => {
  const stats = [
    {
      icon: FiHome,
      value: '5000+',
      label: 'Propriétés',
      description: 'Logements vérifiés'
    },
    {
      icon: FiUsers,
      value: '10000+',
      label: 'Clients',
      description: 'Satisfaits'
    },
    {
      icon: FiAward,
      value: '98%',
      label: 'Satisfaction',
      description: 'Taux de réussite'
    },
    {
      icon: FiTrendingUp,
      value: '15+',
      label: 'Années',
      description: 'D\'expertise'
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          {...fadeInUp}
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            Notre Histoire
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
            Depuis 2008, STAYZAIR s'est imposé comme le leader de l'immobilier au Maroc. 
            Notre engagement envers l'excellence et l'innovation a révolutionné 
            l'expérience de la location immobilière.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex justify-center mb-4">
                <stat.icon className="w-8 h-8 text-sky-400" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">{stat.value}</h3>
              <p className="text-lg font-semibold text-sky-400 mb-1">{stat.label}</p>
              <p className="text-gray-400">{stat.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="space-y-12"
            {...fadeInUp}
          >
            {/* Timeline Item 1 */}
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0 w-24 pt-1">
                <div className="text-sky-400 font-bold">2008</div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-semibold text-white mb-2">Création de STAYZAIR</h3>
                <p className="text-gray-300">
                  Lancement de notre plateforme avec une vision innovante de l'immobilier digital.
                </p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0 w-24 pt-1">
                <div className="text-sky-400 font-bold">2015</div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-semibold text-white mb-2">Expansion Nationale</h3>
                <p className="text-gray-300">
                  Couverture complète des principales villes du Maroc et introduction de nouvelles technologies.
                </p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0 w-24 pt-1">
                <div className="text-sky-400 font-bold">2020</div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-semibold text-white mb-2">Innovation Digitale</h3>
                <p className="text-gray-300">
                  Lancement de notre application mobile et intégration de la réalité virtuelle pour les visites.
                </p>
              </div>
            </div>

            {/* Timeline Item 4 */}
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0 w-24 pt-1">
                <div className="text-sky-400 font-bold">2023</div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-semibold text-white mb-2">Leader du Marché</h3>
                <p className="text-gray-300">
                  STAYZAIR devient la référence de l'immobilier digital au Maroc avec plus de 5000 propriétés.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-16"
          {...fadeInUp}
        >
          <p className="text-gray-300 text-lg mb-8">
            Rejoignez-nous dans cette aventure et découvrez une nouvelle façon de vivre l'immobilier.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-sky-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-sky-600 transition-colors"
          >
            Découvrir Nos Services
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default OurHistory; 