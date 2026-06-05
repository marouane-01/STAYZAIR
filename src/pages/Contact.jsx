import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
    subject: 'general'
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: false,
    message: ''
  });

  const contactInfo = [
    {
      icon: FiMapPin,
      title: 'Notre Adresse',
      content: 'Casablanca, Maroc',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: FiPhone,
      title: 'Téléphone',
      content: '+212 660-408470',
      link: 'tel:+212660408470',
      color: 'from-teal-500 to-emerald-600'
    },
    {
      icon: FiMail,
      title: 'Email',
      content: 'contact@stayzair.com',
      link: 'mailto:contact@stayzair.com',
      color: 'from-emerald-600 to-green-500'
    },
    {
      icon: FiClock,
      title: 'Heures d\'ouverture',
      content: 'Disponible 24h/24',
      subContent: '7 jours sur 7',
      color: 'from-green-500 to-teal-500'
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.message) {
      setFormStatus({
        submitted: true,
        error: true,
        message: 'Veuillez remplir tous les champs obligatoires'
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({
        submitted: true,
        error: true,
        message: 'Veuillez entrer une adresse email valide'
      });
      return;
    }
    
    // Show success message
    setFormStatus({
      submitted: true,
      error: false,
      message: 'Merci pour votre message ! Nous vous répondrons dès que possible.'
    });

    // Reset form
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      message: '',
      subject: 'general'
    });

    // Clear success message after 5 seconds
    setTimeout(() => {
      setFormStatus({
        submitted: false,
        error: false,
        message: ''
      });
    }, 5000);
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
              Contactez-nous
            </span>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              Comment pouvons-nous 
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 text-transparent bg-clip-text"> vous aider </span>
              ?
            </h1>

            <p className="text-xl text-emerald-100/80 max-w-3xl mx-auto mb-12 leading-relaxed">
              Notre équipe est là pour répondre à toutes vos questions et vous accompagner dans vos projets.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-emerald-50 to-white relative">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="h-full bg-white rounded-3xl p-8 shadow-[0_0_50px_0_rgba(0,0,0,0.1)] hover:shadow-[0_0_50px_0_rgba(0,0,0,0.15)] transition-all duration-300">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 p-4 mb-6 transform group-hover:scale-110 transition-all duration-300`}>
                    <info.icon className="w-full h-full text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-emerald-900 mb-4">{info.title}</h3>
                  {info.link ? (
                    <a 
                      href={info.link}
                      className="text-emerald-700 hover:text-emerald-500 transition-colors duration-300"
                    >
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-emerald-700">{info.content}</p>
                  )}
                  {info.subContent && (
                    <p className="text-emerald-600 mt-2">{info.subContent}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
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
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-8">
              Envoyez-nous un message
            </h2>
            <p className="text-xl text-emerald-100/80">
              Nous vous répondrons dans les plus brefs délais pour discuter de votre projet
            </p>
          </motion.div>

          <motion.form 
            onSubmit={handleSubmit} 
            className="max-w-3xl mx-auto bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-emerald-500/20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="fullName" className="block text-emerald-300 mb-2">Nom complet</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-emerald-500/20 text-white placeholder-emerald-300/50 focus:outline-none focus:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-400 transition-colors"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-emerald-300 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-emerald-500/20 text-white placeholder-emerald-300/50 focus:outline-none focus:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-400 transition-colors"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="subject" className="block text-emerald-300 mb-2">Sujet</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-emerald-500/20 text-white focus:outline-none focus:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-400 transition-colors"
              >
                <option value="general" className="bg-emerald-900">Question générale</option>
                <option value="support" className="bg-emerald-900">Support technique</option>
                <option value="business" className="bg-emerald-900">Opportunité commerciale</option>
              </select>
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-emerald-300 mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-emerald-500/20 text-white placeholder-emerald-300/50 focus:outline-none focus:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-400 transition-colors"
                placeholder="Votre message..."
              ></textarea>
            </div>

            <div className="text-center">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold text-lg hover:shadow-xl hover:shadow-amber-500/20 transition-all duration-300"
              >
                Envoyer le message
                <FiSend className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Form Status Message */}
            <AnimatePresence>
              {formStatus.submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`mt-6 p-4 rounded-xl ${
                    formStatus.error 
                      ? 'bg-red-500/10 text-red-300 border border-red-500/20' 
                      : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {formStatus.error ? <FiAlertCircle /> : <FiCheck />}
                    {formStatus.message}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </section>
    </div>
  );
};

export default Contact; 