import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { FiHome, FiSearch, FiKey, FiCamera, FiShield, FiTrendingUp, FiMessageCircle, FiStar, 
         FiCheckCircle, FiClock, FiDollarSign, FiAward, FiArrowRight } from 'react-icons/fi';

const Services = () => {
  const navigate = useNavigate();
  const services = [
    {
      icon: FiHome,
      title: 'Gestion Locative',
      description: 'Gestion complète de votre bien immobilier, de la recherche de locataires à la maintenance.',
      features: ['Sélection des locataires', 'Gestion des contrats', 'Suivi des paiements', 'Maintenance préventive'],
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: FiSearch,
      title: 'Recherche Personnalisée',
      description: 'Service de recherche sur mesure pour trouver le bien idéal selon vos critères.',
      features: ['Analyse des besoins', 'Visites ciblées', 'Négociation', 'Accompagnement'],
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: FiKey,
      title: 'Conciergerie',
      description: 'Service premium de conciergerie pour une gestion clé en main de votre propriété.',
      features: ['Accueil des locataires', 'Ménage professionnel', 'Services à la carte', 'Disponibilité 24/7'],
      color: 'from-rose-500 to-pink-500'
    },
    {
      icon: FiCamera,
      title: 'Photographie Pro',
      description: 'Service de photographie professionnelle pour sublimer votre bien et attirer plus de clients potentiels.',
      features: ['Photos HDR professionnelles', 'Visite virtuelle immersive', 'Retouches expertes'],
      color: 'from-violet-500 to-purple-500'
    }
  ];

  const additionalServices = [
    {
      icon: FiShield,
      title: 'Protection Garantie',
      description: 'Assurance et garanties complètes pour votre tranquillité.',
      color: 'from-teal-400 to-emerald-500'
    },
    {
      icon: FiTrendingUp,
      title: 'Optimisation Locative',
      description: 'Maximisation de votre rendement locatif.',
      color: 'from-orange-400 to-amber-500'
    },
    {
      icon: FiMessageCircle,
      title: 'Conseil Expert',
      description: 'Accompagnement personnalisé par nos experts.',
      color: 'from-pink-400 to-rose-500'
    }
  ];

  const testimonials = [
    {
      name: 'Zakaria',
      role: 'Fondateur & CEO',
      content: 'Un service exceptionnel ! L\'équipe de STAYZAIR a géré ma propriété avec professionnalisme.',
      rating: 5,
      image: '/images/zakaria-profile.webp'
    },
    {
      name: 'Mohamed',
      role: 'Directeur Technique',
      content: 'Grâce à leur expertise, mon investissement est parfaitement géré et rentabilisé.',
      rating: 5,
      image: '/images/si-mohamed.webp'
    }
  ];

  const processSteps = [
    {
      icon: FiCheckCircle,
      title: 'Évaluation Personnalisée',
      description: 'Analyse approfondie de vos besoins et objectifs immobiliers.',
      color: 'from-emerald-400 to-emerald-600'
    },
    {
      icon: FiClock,
      title: 'Gestion Proactive',
      description: 'Suivi régulier et maintenance préventive de votre bien.',
      color: 'from-teal-400 to-teal-600'
    },
    {
      icon: FiDollarSign,
      title: 'Optimisation Financière',
      description: 'Stratégies pour maximiser votre rendement locatif.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: FiAward,
      title: 'Satisfaction Garantie',
      description: 'Engagement qualité et support client premium.',
      color: 'from-emerald-500 to-teal-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Hero Section with Gradient Background */}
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
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Nos Services Premium
            </span>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              Des Solutions 
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 text-transparent bg-clip-text"> Immobilières </span>
              Sur Mesure
            </h1>

            <p className="text-xl text-emerald-100/80 max-w-3xl mx-auto mb-12 leading-relaxed">
              Découvrez notre gamme complète de services immobiliers conçus pour répondre 
              à tous vos besoins avec excellence et professionnalisme.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/properties')}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold text-lg hover:shadow-xl hover:shadow-amber-500/20 transition-all duration-300"
            >
              Commencer Maintenant
              <FiArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Main Services Grid with Glass Effect */}
      <section className="py-24 px-4 bg-gradient-to-b from-emerald-50 to-white relative">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-emerald-900 mb-6">
              Services Principaux
            </h2>
            <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
              Une gamme complète de services immobiliers pour répondre à tous vos besoins,
              de la gestion locative à la valorisation de votre bien.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="h-full bg-white rounded-3xl p-8 shadow-[0_0_50px_0_rgba(0,0,0,0.1)] hover:shadow-[0_0_50px_0_rgba(0,0,0,0.15)] transition-all duration-300">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} p-4 mb-6 transform group-hover:scale-110 transition-all duration-300`}>
                    <service.icon className="w-full h-full text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-emerald-900 mb-4">{service.title}</h3>
                  <p className="text-emerald-700 mb-6 line-clamp-2">{service.description}</p>
                  
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-emerald-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services with Modern Cards */}
      <section className="py-24 px-4 bg-emerald-50/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-emerald-900 mb-6">
              Services Complémentaires
            </h2>
            <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
              Des services additionnels pour optimiser votre expérience et maximiser 
              la valeur de votre investissement.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${service.color} p-3.5 mb-6 transform group-hover:scale-110 transition-all duration-300`}>
                    <service.icon className="w-full h-full text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-emerald-900 mb-3">{service.title}</h3>
                  <p className="text-emerald-700">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials with Modern Design */}
      <section className="py-24 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-emerald-900 mb-6">
              Ce que disent nos clients
            </h2>
            <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
              Découvrez les expériences de nos clients satisfaits et leur confiance 
              dans nos services immobiliers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100">
                  <div className="flex items-center space-x-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FiStar key={i} className="w-5 h-5 text-amber-400 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-emerald-700 mb-6 italic">"{testimonial.content}"</p>
                  
                  <div className="flex items-center space-x-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-emerald-100"
                      onError={e => { e.currentTarget.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='24' fill='%2310b981'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='system-ui' font-weight='700' font-size='20' fill='white'%3E${testimonial.name[0]}%3C/text%3E%3C/svg%3E`; }}
                    />
                    <div>
                      <p className="font-semibold text-emerald-900">{testimonial.name}</p>
                      <p className="text-emerald-600 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Gradient */}
      <section className="py-24 px-4 bg-gradient-to-br from-emerald-600 to-teal-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        </div>
        
        <div className="container mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-8">
              Prêt à nous confier votre bien ?
            </h2>
            <p className="text-xl text-emerald-100 mb-12">
              Contactez-nous dès maintenant pour découvrir comment nous pouvons vous aider
              à optimiser la gestion de votre propriété.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/contact')}
                className="px-8 py-4 bg-amber-500 text-white rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-amber-500/20 transition-all duration-300"
              >
                Nous Contacter
              </motion.button>
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-emerald-700/20 text-white rounded-full font-semibold text-lg hover:bg-emerald-700/30 transition-all duration-300 backdrop-blur-sm"
                >
                  En Savoir Plus
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services; 