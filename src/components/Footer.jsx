import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhone, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  const quickLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Rechercher', path: '/search' },
    { name: 'À Propos', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const socialLinks = [
    { icon: FaFacebookF,  link: 'https://facebook.com',  label: 'Facebook' },
    { icon: FaTwitter,    link: 'https://twitter.com',   label: 'Twitter / X' },
    { icon: FaInstagram,  link: 'https://instagram.com', label: 'Instagram' },
    { icon: FaLinkedinIn, link: 'https://linkedin.com',  label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-gradient-to-br from-[#2C4C3B] via-[#3A5F4D] to-[#1F3A2D] text-gray-300 relative overflow-hidden">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10 pointer-events-none"></div>

      <div className="container mx-auto px-4 pt-12 sm:pt-16 pb-6 sm:pb-8 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand and Description */}
          <motion.div 
            className="space-y-4 sm:space-y-6 text-center sm:text-left"
            {...fadeInUp}
          >
            <Link to="/" className="inline-block">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-2xl sm:text-3xl font-bold text-[#7FB685]"
              >
                STAYZAIR
              </motion.div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto sm:mx-0">
              Votre partenaire de confiance pour trouver l'hébergement parfait pour votre prochaine aventure.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            className="space-y-4 sm:space-y-6 text-center sm:text-left"
            {...fadeInUp}
          >
            <h3 className="text-white text-lg sm:text-xl font-semibold">Liens Rapides</h3>
            <ul className="space-y-3 sm:space-y-4">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-sky-400 transition duration-300 inline-flex items-center space-x-2 group text-sm sm:text-base"
                  >
                    <FaArrowRight className="text-xs sm:text-sm opacity-0 group-hover:opacity-100 transition-opacity text-sky-400" />
                    <span>{link.name}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            className="space-y-4 sm:space-y-6 text-center sm:text-left"
            {...fadeInUp}
          >
            <h3 className="text-white text-lg sm:text-xl font-semibold">Contactez-nous</h3>
            <ul className="space-y-3 sm:space-y-4">
              <motion.li 
                whileHover={{ x: 5 }}
                className="flex items-center justify-center sm:justify-start space-x-3 text-gray-400 text-sm sm:text-base"
              >
                <FaMapMarkerAlt className="text-sky-500 text-base sm:text-lg" />
                <span>Maroc</span>
              </motion.li>
              <motion.li 
                whileHover={{ x: 5 }}
                className="flex items-center justify-center sm:justify-start space-x-3 text-gray-400 text-sm sm:text-base"
              >
                <FaPhone className="text-sky-500 text-base sm:text-lg" />
                <a href="tel:+212660408470" className="hover:text-sky-400 transition duration-300">
                  +212 660-408470
                </a>
              </motion.li>
              <motion.li 
                whileHover={{ x: 5 }}
                className="flex items-center justify-center sm:justify-start space-x-3 text-gray-400 text-sm sm:text-base"
              >
                <FaEnvelope className="text-sky-500 text-base sm:text-lg" />
                <a href="mailto:contact@stayzair.com" className="hover:text-sky-400 transition duration-300">
                  contact@stayzair.com
                </a>
              </motion.li>
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="space-y-4 sm:space-y-6 text-center sm:text-left"
            {...fadeInUp}
          >
            <h3 className="text-white text-lg sm:text-xl font-semibold">Suivez-nous</h3>
            <div className="flex justify-center sm:justify-start flex-wrap gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-12 h-12 sm:w-10 sm:h-10 rounded-full bg-[#3A5F4D]/50 flex items-center justify-center hover:bg-[#7FB685]/70 transition duration-300"
                >
                  <social.icon className="text-gray-300 text-lg sm:text-base" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
            <p className="text-sm text-gray-400 max-w-sm mx-auto sm:mx-0">
              Restez connecté avec nous sur les réseaux sociaux pour les dernières mises à jour.
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div 
          className="w-full h-px bg-gradient-to-r from-transparent via-[#7FB685]/40 to-transparent my-6 sm:my-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />

        {/* Copyright */}
        <motion.div 
          className="text-center text-gray-400 text-xs sm:text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p>© {new Date().getFullYear()} STAYZAIR. Tous droits réservés.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer; 