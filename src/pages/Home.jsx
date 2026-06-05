import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import { FiArrowRight, FiMapPin, FiHome, FiStar, FiUsers } from 'react-icons/fi';

const heroImageUrls = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
];

const Home = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const popularLocations = [
    { 
      id: 1, 
      name: "Boulevard d'Anfa", 
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80", 
      price: "600 MAD",
      district: "Centre-Ville",
      region: "casablanca-settat",
      landmarks: ["Twin Center", "Restaurants", "Boutiques"],
      description: "L'une des artères les plus prestigieuses de Casablanca, idéale pour le shopping et la vie urbaine.",
      coordinates: { lat: 33.5899, lng: -7.6425 },
      rating: 4.8,
      properties: 900,
      popularAreas: ["Anfa", "Twin Center", "Racine"]
    },
    { 
      id: 2, 
      name: "Boulevard Zerktouni", 
      image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=800&q=80", 
      price: "550 MAD",
      district: "Maarif",
      region: "casablanca-settat",
      landmarks: ["Centre Commercial", "Cafés", "Boutiques"],
      description: "Un boulevard dynamique au cœur du quartier Maarif, parfait pour les sorties et le shopping.",
      coordinates: { lat: 33.5821, lng: -7.6266 },
      rating: 4.7,
      properties: 800,
      popularAreas: ["Maarif", "Ghandi", "Bourgogne"]
    },
    { 
      id: 3, 
      name: "Boulevard Ghandi", 
      image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=800&q=80", 
      price: "500 MAD",
      district: "Ghandi",
      region: "casablanca-settat",
      landmarks: ["Parcs", "Écoles", "Commerces"],
      description: "Un quartier résidentiel prisé, calme et proche de toutes les commodités.",
      coordinates: { lat: 33.5606, lng: -7.6616 },
      rating: 4.6,
      properties: 700,
      popularAreas: ["Ghandi", "Oasis", "Ain Chock"]
    },
    { 
      id: 4, 
      name: "Boulevard Abdelmoumen", 
      image: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=800&q=80", 
      price: "480 MAD",
      district: "Abdelmoumen",
      region: "casablanca-settat",
      landmarks: ["Tramway", "Restaurants", "Bureaux"],
      description: "Un axe central moderne, bien desservi par le tramway et proche des affaires.",
      coordinates: { lat: 33.5735, lng: -7.6287 },
      rating: 4.5,
      properties: 650,
      popularAreas: ["Abdelmoumen", "Val Fleuri", "Mers Sultan"]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === heroImageUrls.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: FiHome,
      title: 'Logements Vérifiés',
      description: 'Tous nos logements sont inspectés et certifiés pour votre confort et votre sécurité.',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: FiUsers,
      title: 'Service Personnalisé',
      description: 'Une équipe dédiée pour vous accompagner dans votre recherche de logement.',
      color: 'from-teal-500 to-green-500'
    },
    {
      icon: FiStar,
      title: 'Expérience Premium',
      description: 'Des prestations haut de gamme pour un séjour inoubliable.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Dynamic Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/70 via-teal-900/50 to-black/70"></div>
          <img
            src={heroImageUrls[currentImageIndex]}
            alt="Vue d'un hébergement au Maroc"
            fetchpriority="high"
            decoding="sync"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Content */}
        <div className="relative container mx-auto px-4 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Trouvez votre
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 text-transparent bg-clip-text"> prochain séjour </span>
              idéal
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-emerald-100/90 max-w-3xl mx-auto mb-12"
            >
              Découvrez des hébergements uniques et vivez des expériences inoubliables partout au Maroc
            </motion.p>

            {/* Search Bar */}
            <SearchBar />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-emerald-50 to-white relative">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Pourquoi Nous Choisir
            </span>

            <h2 className="text-4xl font-bold text-emerald-900 mb-6">
              Une Expérience 
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 text-transparent bg-clip-text"> Unique </span>
              de Location
            </h2>

            <p className="text-xl text-emerald-700 max-w-3xl mx-auto">
              Découvrez ce qui fait la différence dans notre approche de la location immobilière
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="h-full bg-white rounded-3xl p-8 shadow-[0_0_50px_0_rgba(0,0,0,0.1)] hover:shadow-[0_0_50px_0_rgba(0,0,0,0.15)] transition-all duration-300">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} p-4 mb-6 transform group-hover:scale-110 transition-all duration-300`}>
                    <feature.icon className="w-full h-full text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-emerald-900 mb-4">{feature.title}</h3>
                  <p className="text-emerald-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Locations Section */}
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
              Destinations Populaires
            </span>

            <h2 className="text-4xl font-bold text-white mb-8">
              Découvrez nos 
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 text-transparent bg-clip-text"> meilleures destinations</span>
            </h2>

            <p className="text-xl text-emerald-100/80 max-w-3xl mx-auto">
              Explorez les lieux les plus prisés du Maroc et trouvez votre prochaine destination
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularLocations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="h-full bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300">
                  <div className="relative w-full h-48 mb-6 rounded-2xl overflow-hidden">
                    <img 
                      src={location.image} 
                      alt={location.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <p className="text-white font-semibold">{location.name}</p>
                      <p className="text-emerald-300 text-sm">À partir de {location.price}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <FiMapPin className="w-5 h-5 text-emerald-400" />
                      <span className="text-emerald-300">{location.district}</span>
                    </div>

                    <p className="text-emerald-100/80 line-clamp-2">{location.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-amber-400">
                        <FiStar className="w-5 h-5 fill-current" />
                        <span className="font-medium">{location.rating}</span>
                      </div>
                      <span className="text-emerald-300 text-sm">{location.properties} propriétés</span>
                    </div>

                    <Link to={`/properties?destination=${encodeURIComponent(location.name)}`}>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full px-6 py-3 mt-4 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        Découvrir
                        <FiArrowRight className="w-5 h-5" />
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-8">
              Prêt à commencer votre aventure ?
            </h2>
            <p className="text-xl text-emerald-100/80 mb-12">
              Rejoignez des milliers de voyageurs satisfaits et découvrez le Maroc comme jamais auparavant
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/properties">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-amber-500/20 transition-all duration-300"
                >
                  Commencer Maintenant
                </motion.button>
              </Link>
              <Link to="/services">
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

export default Home; 