import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Comment réserver une propriété sur STAYZAIR ?',
      answer: 'Réserver une propriété sur STAYZAIR est simple. Commencez par rechercher votre destination et vos dates. Parcourez les propriétés disponibles, sélectionnez celle qui vous convient et cliquez sur "Réserver". Suivez les étapes pour finaliser votre réservation et votre paiement.'
    },
    {
      question: 'Quelle est la politique d\'annulation ?',
      answer: 'Notre politique d\'annulation varie selon la propriété et le moment de votre annulation. En général, vous pouvez annuler jusqu\'à 24 heures avant l\'arrivée pour un remboursement complet. Certaines propriétés peuvent avoir des politiques différentes, qui seront clairement indiquées lors de la réservation.'
    },
    {
      question: 'Comment contacter le propriétaire ?',
      answer: 'Une fois votre réservation confirmée, vous aurez accès aux coordonnées du propriétaire via notre système de messagerie. Vous pouvez l\'utiliser pour poser des questions, coordonner votre arrivée ou discuter de besoins particuliers.'
    },
    {
      question: 'Quels moyens de paiement acceptez-vous ?',
      answer: 'Nous acceptons toutes les principales cartes de crédit (Visa, MasterCard, American Express), PayPal et, dans certains cas, les virements bancaires. Les moyens de paiement peuvent varier selon la région et la propriété.'
    },
    {
      question: 'Comment puis-je accéder à ma propriété réservée ?',
      answer: 'Les procédures d\'accès varient selon la propriété. Certaines propriétés offrent un accès autonome avec des codes d\'entrée, tandis que d\'autres peuvent nécessiter une rencontre avec l\'hôte. Les instructions détaillées vous seront fournies après la confirmation de votre réservation.'
    },
    {
      question: 'Que faire en cas de problème pendant mon séjour ?',
      answer: 'Si vous rencontrez des problèmes pendant votre séjour, veuillez contacter immédiatement le propriétaire via notre système de messagerie. Pour les urgences, vous pouvez également contacter notre équipe de support disponible 24h/24 et 7j/7.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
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
              Questions Fréquentes
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Foire Aux{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 text-transparent bg-clip-text">
                Questions
              </span>
            </h1>
            <p className="text-xl text-emerald-100/80 max-w-3xl mx-auto leading-relaxed">
              Trouvez les réponses aux questions fréquentes sur la réservation et le séjour avec STAYZAIR
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-inset transition-colors hover:bg-emerald-50/50"
                  aria-expanded={openIndex === index}
                >
                  <div className="flex justify-between items-center gap-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {faq.question}
                    </h3>
                    <motion.span
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex-shrink-0"
                    >
                      <svg
                        className="w-5 h-5 text-emerald-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </motion.span>
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-0">
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-white rounded-3xl shadow-lg border border-emerald-100 p-8 max-w-2xl mx-auto text-center"
          >
            <h2 className="text-2xl font-bold text-emerald-900 mb-4">Vous avez encore des questions ?</h2>
            <p className="text-gray-600 mb-8">
              Vous ne trouvez pas ce que vous cherchez ? Notre équipe de support est là pour vous aider.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                Contacter le Support
              </Link>
              <a
                href="tel:+212660408470"
                className="px-6 py-3 border-2 border-emerald-600 text-emerald-600 rounded-xl hover:bg-emerald-50 transition-colors font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                Appeler le Support
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
