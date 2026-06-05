import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAward, FiUsers, FiStar, FiGlobe, FiMapPin, FiCalendar } from 'react-icons/fi';

const About = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
    {
      name: 'Zakaria',
      role: 'Fondateur & CEO',
      image: '/images/zakaria-profile.webp',
      description: 'Passionné par le voyage et l\'innovation',
      longDescription: 'Zakaria a révolutionné l\'approche du tourisme au Maroc. Sa vision unique combine technologie et hospitalité traditionnelle.',
      skills: ['Leadership', 'Innovation', 'Stratégie'],
      achievements: [
        'Prix de l\'Entrepreneur de l\'Année 2022',
        'Membre du conseil du Tourisme Digital',
        'Conférencier TEDx'
      ],
      location: 'Casablanca, Maroc',
      joinDate: 'Fondateur depuis 2024',
      social: {
        linkedin: 'https://www.linkedin.com/in/zakaria-ghoulam-b17b75227',
        twitter: '#',
        email: 'zakaria@stayzair.com'
      }
    },
    {
      name: 'Mohamed',
      role: 'Directeur Technique',
      image: '/images/si-mohamed.webp',
      description: 'Expert en technologies du voyage',
      longDescription: 'Mohamed dirige l\'innovation technique chez STAYZAIR, en développant des solutions qui redéfinissent l\'expérience utilisateur. Son expertise en IA et en cloud computing a permis de créer une plateforme unique.',
      skills: ['Tech', 'Architecture', 'Cloud'],
      achievements: [
        'Développement de l\'architecture cloud',
        'Implementation de l\'IA prédictive',
        'Optimisation des performances'
      ],
      location: 'Casablanca, Maroc',
      joinDate: 'Depuis 2020',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'mohamed@stayzair.com'
      }
    }
  ];

  const stats = [
    { 
      number: '10K+', 
      label: 'Voyageurs Satisfaits', 
      icon: FiUsers, 
      description: 'Des milliers de clients nous font confiance'
    },
    { 
      number: '50+', 
      label: 'Destinations', 
      icon: FiGlobe, 
      description: 'À travers tout le Maroc'
    },
    { 
      number: '100%', 
      label: 'Satisfaction Client', 
      icon: FiStar, 
      description: 'Notre priorité absolue'
    },
    { 
      number: '24/7', 
      label: 'Support Disponible', 
      icon: FiAward, 
      description: 'Toujours là pour vous'
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    hover: { 
      y: -10,
      transition: {
        duration: 0.3
      }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-900 pt-32 pb-20">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
          <div className="absolute inset-0 bg-emerald-900/20"></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Notre Histoire
            </span>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              Redéfinir l'Expérience du 
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 text-transparent bg-clip-text"> Voyage </span>
              au Maroc
            </h1>

            <p className="text-xl text-emerald-100/80 max-w-3xl mx-auto mb-12 leading-relaxed">
              Depuis notre création, nous nous efforçons de transformer la façon dont les gens 
              découvrent et vivent le Maroc, en créant des expériences uniques et mémorables.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-emerald-50 to-white relative">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="h-full bg-white rounded-3xl p-8 shadow-[0_0_50px_0_rgba(0,0,0,0.1)] hover:shadow-[0_0_50px_0_rgba(0,0,0,0.15)] transition-all duration-300">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 p-4 mb-6 transform group-hover:scale-110 transition-all duration-300">
                    <stat.icon className="w-full h-full text-white" />
                  </div>
                  
                  <h3 className="text-3xl font-bold text-emerald-900 mb-2">{stat.number}</h3>
                  <p className="text-lg font-semibold text-emerald-700 mb-2">{stat.label}</p>
                  <p className="text-emerald-600">{stat.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
          <div className="absolute inset-0 bg-emerald-900/20"></div>
        </div>
        
        <div className="container mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Notre Équipe
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Des Experts 
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 text-transparent bg-clip-text"> Passionnés</span>
            </h2>

            <p className="text-xl text-emerald-100/80 max-w-3xl mx-auto">
              Une équipe dévouée qui travaille sans relâche pour vous offrir la meilleure expérience possible.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div 
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="h-full bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300 relative">
                  <div className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/40">
                    <span className="text-emerald-300 font-bold">{index + 1}</span>
                  </div>
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    {member.image ? (
                      <img 
                        src={member.image} 
                        alt={member.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover rounded-2xl"
                        onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'flex'; }}
                      />
                    ) : (
                      <div className="w-full h-full rounded-2xl bg-emerald-500/20 flex items-center justify-center">
                        <span className="text-3xl text-emerald-300">{member.name[0]}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl"></div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-emerald-300 font-medium mb-4">{member.role}</p>
                  <p className="text-emerald-100/80 mb-6">{member.description}</p>

                  <div className="flex justify-center space-x-4">
                    {Object.entries(member.social).map(([platform, link]) => (
                      <a
                        key={platform}
                        href={link}
                        className="text-emerald-400 hover:text-emerald-300 transition-colors"
                      >
                        {platform.charAt(0).toUpperCase() + platform.slice(1)}
                      </a>
                    ))}
                  </div>

                  <motion.button
                    onClick={() => setSelectedMember(member)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6 w-full px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300"
                  >
                    En savoir plus
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Member Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-900 rounded-3xl p-8 max-w-2xl w-full relative"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] rounded-3xl opacity-20"></div>
              
              <div className="relative">
                <div className="flex items-start gap-6 mb-8">
                  <img 
                    src={selectedMember.image} 
                    alt={selectedMember.name}
                    className="w-24 h-24 rounded-2xl object-cover"
                    onError={e => { e.currentTarget.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' rx='12' fill='%2310b981'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='system-ui' font-weight='700' font-size='40' fill='white'%3E${selectedMember.name[0]}%3C/text%3E%3C/svg%3E`; }}
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{selectedMember.name}</h3>
                    <p className="text-emerald-300 font-medium">{selectedMember.role}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-emerald-300 mb-2">À propos</h4>
                    <p className="text-emerald-100/80">{selectedMember.longDescription}</p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-emerald-300 mb-2">Compétences</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedMember.skills.map(skill => (
                        <span 
                          key={skill}
                          className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-emerald-300 mb-2">Réalisations</h4>
                    <ul className="space-y-2">
                      {selectedMember.achievements.map(achievement => (
                        <li 
                          key={achievement}
                          className="flex items-center gap-2 text-emerald-100/80"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-6">
                    <div>
                      <div className="flex items-center gap-2 text-emerald-300">
                        <FiMapPin className="w-4 h-4" />
                        <span>{selectedMember.location}</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-emerald-300">
                        <FiCalendar className="w-4 h-4" />
                        <span>{selectedMember.joinDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedMember(null)}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300"
                    >
                      Fermer
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default About; 