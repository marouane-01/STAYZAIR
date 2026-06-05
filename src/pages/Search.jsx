import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useSpring } from 'framer-motion';
import PropertyMap from '../components/PropertyMap';

const moroccanCities = [
  { id: 1, name: 'Casablanca', value: 'casablanca', location: { lat: 33.5731, lng: -7.5898 } },
  { id: 2, name: 'Bouznika', value: 'bouznika', location: { lat: 33.7933, lng: -7.1588 } },
  { id: 3, name: 'Marrakech', value: 'marrakech', location: { lat: 31.6295, lng: -7.9811 } },
  { id: 4, name: 'Fès', value: 'fes', location: { lat: 34.0181, lng: -5.0078 } },
  { id: 5, name: 'Tanger', value: 'tanger', location: { lat: 35.7595, lng: -5.8340 } },
  { id: 6, name: 'Agadir', value: 'agadir', location: { lat: 30.4278, lng: -9.5981 } },
  { id: 7, name: 'Meknès', value: 'meknes', location: { lat: 33.8731, lng: -5.5320 } },
  { id: 8, name: 'Oujda', value: 'oujda', location: { lat: 34.6867, lng: -1.9114 } },
];

// Enhanced property data with more details
const sampleProperties = [
  {
    id: 1,
    title: "Appartement Bahia Golf Beach Bouznika",
    city: "bouznika",
    price: 1500,
    rating: 4.7,
    reviews: 95,
    image: "/images/Pic Appartement Bahia Golf Beach.webp",
    images: [
      "/images/Pic Appartement Bahia Golf Beach.webp",
      "/images/Appartement Bahia Golf Beach BouznikaPlage & Golf1.webp",
      "/images/Appartement Bahia Golf Beach BouznikaPlage & Golf2.webp"
    ],
    beds: 3,
    baths: 2,
    area: 180,
    features: ["Vue Mer", "Accès Plage", "Golf", "Piscine"],
    amenities: ["WiFi", "Climatisation", "Parking", "Sécurité 24/7"],
    location: { lat: 33.7933, lng: -7.1588 },
    host: {
      name: "Karim H.",
      rating: 4.8,
      response_rate: 97,
      response_time: "< 1 heure",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80"
    }
  },
  {
    id: 2,
    title: "Villa Moderne à Casablanca",
    city: "casablanca",
    price: 1200,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    ],
    beds: 4,
    baths: 3,
    area: 250,
    features: ["Piscine", "Vue Mer", "Jardin", "Parking"],
    amenities: ["WiFi", "Climatisation", "Cuisine équipée", "Sécurité 24/7"],
    location: { lat: 33.5731, lng: -7.5898 },
    host: {
      name: "Sarah M.",
      rating: 4.9,
      response_rate: 98,
      response_time: "< 1 heure",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80"
    }
  },
  {
    id: 3,
    title: "Riad Traditionnel à Marrakech",
    city: "marrakech",
    price: 950,
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1572867955559-3dd0466cc2e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1572867955559-3dd0466cc2e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1572867955559-3dd0466cc2e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1572867955559-3dd0466cc2e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    ],
    beds: 3,
    baths: 2,
    area: 180,
    features: ["Patio", "Piscine", "Terrasse", "Climatisation"],
    amenities: ["WiFi", "Climatisation", "Cuisine équipée"],
    location: { lat: 31.6295, lng: -7.9811 },
    host: {
      name: "Mohamed B.",
      rating: 4.8,
      response_rate: 95,
      response_time: "< 2 heures",
      image: "https://images.unsplash.com/photo-1572867955559-3dd0466cc2e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80"
    }
  },
  {
    id: 4,
    title: "Appartement Vue Mer à Tanger",
    city: "tanger",
    price: 800,
    rating: 4.7,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    ],
    beds: 2,
    baths: 1,
    area: 120,
    features: ["Vue Mer", "Balcon", "Parking", "Sécurité"],
    amenities: ["WiFi", "Climatisation"],
    location: { lat: 35.7595, lng: -5.8340 },
    host: {
      name: "Amina H.",
      rating: 4.6,
      response_rate: 90,
      response_time: "< 3 heures",
      image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80"
    }
  },
];

// Enhanced background animation variants
const backgroundVariants = {
  animate: {
    backgroundPosition: ['0% 0%', '100% 100%'],
    transition: {
      duration: 30,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse"
    }
  }
};

// Noise texture animation
const noiseVariants = {
  animate: {
    backgroundPosition: ['0% 0%', '100% 100%', '0% 100%', '100% 0%'],
    transition: {
      duration: 8,
      ease: "linear",
      repeat: Infinity,
    }
  }
};

// Enhanced floating shape variants
const floatingShapeVariants = {
  animate: custom => ({
    y: [0, -20 * custom, 0],
    x: [0, 10 * custom, 0],
    rotate: [0, 5 * custom, -5 * custom, 0],
    scale: [1, 1 + custom * 0.1, 1],
    transition: {
      duration: 6 + custom * 2,
      ease: "easeInOut",
      repeat: Infinity,
    }
  })
};

// Advanced particle system variants
const particleVariants = {
  animate: custom => ({
    y: [0, custom * -50],
    x: [0, custom * 30],
    rotate: [0, custom * 360],
    scale: [1, 1 + custom * 0.5, 1],
    opacity: [0, 0.6, 0],
    transition: {
      duration: 8 + custom * 2,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse"
    }
  })
};

const constellationVariants = {
  animate: {
    opacity: [0.2, 0.8, 0.2],
    scale: [1, 1.05, 1],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

const shootingStarVariants = {
  animate: custom => ({
    x: ['-100%', '200%'],
    y: ['-100%', '200%'],
    opacity: [0, 1, 0],
    transition: {
      duration: 2 + custom * 2,
      repeat: Infinity,
      delay: custom * 5,
      ease: "easeInOut"
    }
  })
};

const galaxyVariants = {
  animate: {
    rotate: [0, 360],
    scale: [1, 1.1, 1],
    transition: {
      duration: 150,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

const Search = () => {
  const [searchParams] = useSearchParams();
  const [selectedCity, setSelectedCity] = useState(searchParams.get('location') || '');
  const [arrivalDate, setArrivalDate] = useState(searchParams.get('arrival') || '');
  const [departureDate, setDepartureDate] = useState(searchParams.get('departure') || '');
  const [travelers, setTravelers] = useState(parseInt(searchParams.get('travelers')) || 1);
  const [properties, setProperties] = useState([]);
  const [sortBy, setSortBy] = useState('recommended');
  const [viewType, setViewType] = useState('grid');
  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    beds: 'all',
    amenities: [],
    propertyType: 'all'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [activeImageIndex, setActiveImageIndex] = useState({});
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mouseVelocity, setMouseVelocity] = useState({ x: 0, y: 0 });
  const [lastMousePosition, setLastMousePosition] = useState({ x: 0, y: 0 });
  const springConfig = { stiffness: 100, damping: 30 };
  const springX = useSpring(0, springConfig);
  const springY = useSpring(0, springConfig);

  // Generate random particles with memoization
  const particles = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 2 + 0.5,
      color: i % 4
    }));
  }, []);

  const handleMouseMove = useCallback((e) => {
    const { clientX, clientY } = e;
    const moveX = clientX - window.innerWidth / 2;
    const moveY = clientY - window.innerHeight / 2;
    
    // Calculate velocity
    const velocityX = clientX - lastMousePosition.x;
    const velocityY = clientY - lastMousePosition.y;
    
    setMouseVelocity({ x: velocityX, y: velocityY });
    setLastMousePosition({ x: clientX, y: clientY });
    setMousePosition({ x: moveX, y: moveY });
    
    // Update springs
    springX.set(moveX);
    springY.set(moveY);
  }, [lastMousePosition, springX, springY]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  useEffect(() => {
    // Filter properties based on search parameters
    let filteredProperties = sampleProperties;
    
    if (selectedCity) {
      filteredProperties = filteredProperties.filter(
        property => property.city.toLowerCase() === selectedCity.toLowerCase()
      );
    }

    if (arrivalDate && departureDate) {
      // Add date filtering logic here if needed
      // This would depend on your property availability data structure
    }

    // Filter by number of travelers if needed
    if (travelers > 1) {
      filteredProperties = filteredProperties.filter(
        property => property.maxGuests >= travelers
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-asc':
        filteredProperties.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filteredProperties.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filteredProperties.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // 'recommended' - no specific sort
        break;
    }

    setProperties(filteredProperties);
  }, [selectedCity, arrivalDate, departureDate, travelers, sortBy]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const toggleWishlist = (propertyId) => {
    setWishlist(prev => 
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const nextImage = (propertyId) => {
    const property = properties.find(p => p.id === propertyId);
    setActiveImageIndex(prev => ({
      ...prev,
      [propertyId]: ((prev[propertyId] || 0) + 1) % property.images.length
    }));
  };

  const prevImage = (propertyId) => {
    const property = properties.find(p => p.id === propertyId);
    setActiveImageIndex(prev => ({
      ...prev,
      [propertyId]: ((prev[propertyId] || 0) - 1 + property.images.length) % property.images.length
    }));
  };

  return (
    <div 
      className="min-h-screen relative bg-gradient-to-br from-[#0A0339] via-[#1B0B4B] to-[#4B1167] overflow-hidden"
    >
      {/* Enhanced Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Cosmic Core */}
        <motion.div
          variants={galaxyVariants}
          animate="animate"
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 50% 50%,
                rgba(250, 204, 21, 0.4) 0%,
                rgba(217, 70, 239, 0.35) 15%,
                rgba(139, 92, 246, 0.3) 30%,
                rgba(99, 102, 241, 0.25) 45%,
                rgba(14, 165, 233, 0.2) 60%,
                transparent 80%
              )
            `,
            filter: 'blur(40px)',
          }}
        />

        {/* Holographic Noise */}
        <motion.div
          variants={noiseVariants}
          animate="animate"
          className="absolute inset-0 opacity-[0.25] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundSize: '200% 200%',
            filter: 'hue-rotate(45deg)',
          }}
        />

        {/* Cosmic Energy Fields */}
        <motion.div
          animate={{
            opacity: [0.4, 0.7, 0.4],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 30% 20%, rgba(250, 204, 21, 0.4) 0%, transparent 40%),
              radial-gradient(circle at 70% 60%, rgba(217, 70, 239, 0.4) 0%, transparent 40%),
              radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.35) 0%, transparent 40%)
            `,
            filter: 'blur(30px)',
          }}
        />

        {/* Enhanced Particle System */}
        <div className="absolute inset-0">
          {particles.map((particle) => (
            <motion.div
              key={`particle-${particle.id}`}
              variants={particleVariants}
              animate="animate"
              custom={particle.speed}
              className={`absolute rounded-full ${
                particle.color === 0 ? 'bg-[#FAC21B]/60' :
                particle.color === 1 ? 'bg-[#D946EF]/60' :
                particle.color === 2 ? 'bg-[#0EA5E9]/60' :
                'bg-[#8B5CF6]/60'
              }`}
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                filter: 'blur(1px)',
                boxShadow: `
                  0 0 ${particle.size * 2}px currentColor,
                  0 0 ${particle.size * 4}px currentColor,
                  0 0 ${particle.size * 6}px currentColor,
                  0 0 ${particle.size * 8}px currentColor
                `,
                transform: `translate(${mouseVelocity.x * particle.speed}px, ${mouseVelocity.y * particle.speed}px)`,
              }}
            />
          ))}
        </div>

        {/* Quantum Constellations */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`constellation-${i}`}
            variants={constellationVariants}
            animate="animate"
            className="absolute"
            style={{
              top: `${20 + i * 30}%`,
              left: `${20 + i * 30}%`,
              width: '200px',
              height: '200px',
              background: `
                radial-gradient(1px 1px at 50% 50%, rgba(250, 204, 21, 0.9) 100%, transparent),
                radial-gradient(1px 1px at 30% 30%, rgba(217, 70, 239, 0.9) 100%, transparent),
                radial-gradient(1px 1px at 70% 70%, rgba(14, 165, 233, 0.9) 100%, transparent),
                radial-gradient(1px 1px at 30% 70%, rgba(139, 92, 246, 0.9) 100%, transparent),
                radial-gradient(1px 1px at 70% 30%, rgba(250, 204, 21, 0.9) 100%, transparent)
              `,
              filter: 'drop-shadow(0 0 3px rgba(250, 204, 21, 0.6))',
            }}
          />
        ))}

        {/* Plasma Trails */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`plasma-${i}`}
            variants={shootingStarVariants}
            animate="animate"
            custom={i}
            className="absolute w-[3px] h-[3px]"
            style={{
              background: 'linear-gradient(45deg, #FAC21B, #D946EF, #0EA5E9)',
              boxShadow: `
                0 0 4px #FAC21B,
                0 0 8px #D946EF,
                0 0 12px #0EA5E9,
                0 0 16px rgba(250, 204, 21, 0.6),
                0 0 20px rgba(217, 70, 239, 0.6)
              `,
              transform: `rotate(${45 + i * 30}deg)`,
            }}
          />
        ))}

        {/* Quantum Aurora */}
        <motion.div
          animate={{
            x: springX,
            y: springY,
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(60deg, 
                rgba(250, 204, 21, 0.4) 0%,
                rgba(217, 70, 239, 0.4) 20%,
                rgba(14, 165, 233, 0.4) 40%,
                rgba(139, 92, 246, 0.4) 60%,
                rgba(250, 204, 21, 0.4) 80%,
                rgba(217, 70, 239, 0.4) 100%
              )
            `,
            mixBlendMode: 'screen',
            filter: 'blur(60px)',
            transform: `perspective(1000px) rotateX(${mousePosition.y * 0.02}deg) rotateY(${mousePosition.x * 0.02}deg)`,
          }}
        />

        {/* Quantum Grid */}
        <motion.div 
          className="absolute inset-0"
          style={{
            transform: `perspective(1000px) rotateX(${mousePosition.y * 0.02}deg) rotateY(${mousePosition.x * 0.02}deg)`,
            opacity: 0.2,
          }}
        >
          <motion.div 
            className="absolute inset-0"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(250, 204, 21, 0.3) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(217, 70, 239, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '4rem 4rem',
              filter: 'drop-shadow(0 0 2px rgba(14, 165, 233, 0.3))',
            }}
          />
        </motion.div>

        {/* Quantum Nebula */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.4, 0.7, 0.4],
            rotate: [0, 5, -5, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 70% 20%, rgba(250, 204, 21, 0.5) 0%, transparent 50%),
              radial-gradient(circle at 30% 70%, rgba(217, 70, 239, 0.5) 0%, transparent 50%),
              radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.4) 0%, transparent 60%)
            `,
            filter: 'blur(50px)',
            mixBlendMode: 'screen',
          }}
        />

        {/* Quantum Atmosphere */}
        <motion.div
          animate={{
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 mix-blend-screen"
          style={{
            background: `
              radial-gradient(circle at ${50 + mousePosition.x * 0.01}% ${50 + mousePosition.y * 0.01}%, 
                rgba(250, 204, 21, 0.5) 0%, 
                rgba(217, 70, 239, 0.4) 30%, 
                rgba(14, 165, 233, 0.3) 60%,
                rgba(139, 92, 246, 0.2) 80%,
                transparent 100%
              )
            `,
            filter: 'blur(40px) hue-rotate(15deg)',
          }}
        />

        {/* Prismatic Highlights */}
        <motion.div
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0"
          style={{
            background: `
              conic-gradient(
                from 0deg at 50% 50%,
                rgba(250, 204, 21, 0.3),
                rgba(217, 70, 239, 0.3),
                rgba(14, 165, 233, 0.3),
                rgba(139, 92, 246, 0.3),
                rgba(250, 204, 21, 0.3)
              )
            `,
            mixBlendMode: 'overlay',
            filter: 'blur(70px)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 pt-24">
      <div className="container mx-auto px-4 py-8">
          {/* Search Stats and Filters */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">
                  {selectedCity 
                    ? `${properties.length} hébergements à ${moroccanCities.find(c => c.value === selectedCity)?.name}`
                    : 'Tous les hébergements'}
                </h1>
                <p className="text-gray-300 mt-2">Trouvez l'hébergement parfait pour votre séjour</p>
              </div>

              <div className="flex items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowFilters(!showFilters)}
                  className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-xl border border-indigo-100/20 shadow-sm hover:shadow-md transition-all flex items-center gap-2"
                >
                  <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                  <span>Filtres</span>
                </motion.button>

                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white/80 backdrop-blur-sm px-4 py-2 pr-10 rounded-xl border border-indigo-100/20 shadow-sm hover:border-indigo-200/30 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="recommended">Recommandés</option>
                    <option value="price-asc">Prix croissant</option>
                    <option value="price-desc">Prix décroissant</option>
                    <option value="rating">Mieux notés</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-indigo-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {/* View Toggle */}
                <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-indigo-100/20 p-1 flex shadow-sm">
                  <button
                    onClick={() => setViewType('grid')}
                    className={`p-2 rounded-lg transition-all ${
                      viewType === 'grid'
                        ? 'bg-indigo-500 text-white'
                        : 'text-gray-600 hover:bg-indigo-50'
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
              <button
                    onClick={() => setViewType('list')}
                    className={`p-2 rounded-lg transition-all ${
                      viewType === 'list'
                        ? 'bg-indigo-500 text-white'
                        : 'text-gray-600 hover:bg-indigo-50'
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                    </svg>
              </button>
                </div>
              </div>
            </div>

            {/* Advanced Filters Panel */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-indigo-100/20 p-6 mb-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Price Range */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Prix par nuit</label>
                      <div className="flex items-center gap-4">
                        <input
                          type="number"
                          value={filters.priceRange[0]}
                          onChange={(e) => setFilters(prev => ({...prev, priceRange: [parseInt(e.target.value), prev.priceRange[1]]}))}
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                          placeholder="Min"
                        />
                        <span className="text-gray-500">-</span>
                        <input
                          type="number"
                          value={filters.priceRange[1]}
                          onChange={(e) => setFilters(prev => ({...prev, priceRange: [prev.priceRange[0], parseInt(e.target.value)]}))}
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                          placeholder="Max"
                        />
                      </div>
                    </div>

                    {/* Bedrooms */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Chambres</label>
                      <select
                        value={filters.beds}
                        onChange={(e) => setFilters(prev => ({...prev, beds: e.target.value}))}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                      >
                        <option value="all">Toutes</option>
                        <option value="1">1 chambre</option>
                        <option value="2">2 chambres</option>
                        <option value="3">3 chambres</option>
                        <option value="4+">4+ chambres</option>
                      </select>
                    </div>

                    {/* Property Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Type de bien</label>
                      <select
                        value={filters.propertyType}
                        onChange={(e) => setFilters(prev => ({...prev, propertyType: e.target.value}))}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                      >
                        <option value="all">Tous</option>
                        <option value="apartment">Appartement</option>
                        <option value="house">Maison</option>
                        <option value="villa">Villa</option>
                        <option value="riad">Riad</option>
                      </select>
                    </div>

                    {/* Amenities */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Équipements</label>
                      <div className="space-y-2">
                        {['WiFi', 'Piscine', 'Climatisation', 'Parking'].map(amenity => (
                          <label key={amenity} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={filters.amenities.includes(amenity)}
                              onChange={(e) => setFilters(prev => ({
                                ...prev,
                                amenities: e.target.checked
                                  ? [...prev.amenities, amenity]
                                  : prev.amenities.filter(a => a !== amenity)
                              }))}
                              className="rounded border-gray-300 text-indigo-500 focus:ring-indigo-500/20"
                            />
                            <span className="text-sm text-gray-600">{amenity}</span>
                          </label>
            ))}
          </div>
        </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* City Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {moroccanCities.map((city) => (
                <motion.button
                  key={city.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedCity(city.value === selectedCity ? '' : city.value)}
                  className={`p-4 rounded-xl text-center transition-all backdrop-blur-sm relative overflow-hidden group ${
                    selectedCity === city.value
                      ? 'bg-gradient-to-r from-indigo-500 to-teal-500 text-white shadow-lg'
                      : 'bg-white/80 hover:bg-indigo-50/80 shadow-md hover:shadow-lg'
                  }`}
                >
                  <span className="relative z-10">{city.name}</span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-indigo-400/20 to-teal-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ x: "100%" }}
                    whileHover={{ x: "-100%" }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.button>
              ))}
        </div>
          </motion.div>

          {/* Property Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={viewType}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className={viewType === 'grid' 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "flex flex-col gap-6"
              }
            >
            {properties.map((property) => (
                <motion.div
                key={property.id}
                  variants={itemVariants}
                  className={`group ${viewType === 'list' ? 'flex gap-6' : ''}`}
              >
                  <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-indigo-100/20 ${
                    viewType === 'list' ? 'flex-1 flex' : ''
                  }`}>
                    {/* Image Container */}
                    <div className={`relative overflow-hidden ${viewType === 'list' ? 'w-1/3' : ''}`}>
                <img
                        src={property.images[activeImageIndex[property.id] || 0]}
                  alt={property.title}
                  loading="lazy"
                  decoding="async"
                        className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Image Navigation */}
                      {property.images.length > 1 && (
                        <>
                          <button
                            onClick={(e) => { e.preventDefault(); prevImage(property.id); }}
                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          >
                            <svg className="w-4 h-4 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <button
                            onClick={(e) => { e.preventDefault(); nextImage(property.id); }}
                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          >
                            <svg className="w-4 h-4 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        </>
                      )}

                      {/* Image Indicators */}
                      {property.images.length > 1 && (
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                          {property.images.map((_, index) => (
                            <div
                              key={index}
                              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                                index === (activeImageIndex[property.id] || 0)
                                  ? 'bg-white w-3'
                                  : 'bg-white/60'
                              }`}
                            />
                          ))}
                        </div>
                      )}

                      {/* Wishlist Button */}
                      <button
                        onClick={(e) => { e.preventDefault(); toggleWishlist(property.id); }}
                        className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                      >
                        <svg
                          className={`w-5 h-5 ${
                            wishlist.includes(property.id)
                              ? 'text-red-500 fill-current'
                              : 'text-gray-600'
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                          />
                        </svg>
                      </button>

                      {/* Premium Badge */}
                      {property.rating >= 4.8 && (
                        <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                          Premium
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className={`p-6 ${viewType === 'list' ? 'flex-1' : ''}`}>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-semibold group-hover:text-indigo-600 transition-colors">
                            {property.title}
                          </h3>
                          <p className="text-gray-600">
                    {moroccanCities.find(city => city.value === property.city)?.name}
                  </p>
                        </div>
                        <div className="flex items-center bg-indigo-50 px-2 py-1 rounded-lg">
                          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span className="ml-1 text-sm font-medium text-gray-900">{property.rating}</span>
                          <span className="mx-1 text-gray-400">•</span>
                          <span className="text-sm text-gray-600">{property.reviews} avis</span>
                        </div>
                      </div>

                      {/* Host Info */}
                      <div className="flex items-center gap-3 mb-4">
                        <img
                          src={property.host.image}
                          alt={property.host.name}
                          loading="lazy"
                          decoding="async"
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{property.host.name}</p>
                          <p className="text-xs text-gray-500">
                            Répond en {property.host.response_time}
                          </p>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {property.features.map((feature, index) => (
                          <span
                            key={index}
                            className="bg-indigo-50 text-indigo-600 px-2 py-1 rounded-lg text-sm"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      {/* Amenities */}
                      <div className="flex flex-wrap gap-3 mb-4">
                        {property.amenities.map((amenity, index) => (
                          <span
                            key={index}
                            className="flex items-center text-sm text-gray-600"
                          >
                            <svg className="w-4 h-4 mr-1 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {amenity}
                          </span>
                        ))}
                      </div>

                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-teal-600 font-bold text-lg">
                            {property.price} MAD <span className="text-sm text-gray-600">/nuit</span>
                          </p>
                          <p className="text-sm text-gray-500">{property.area}m² • {property.beds} ch • {property.baths} sdb</p>
                        </div>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-gradient-to-r from-indigo-500 to-teal-500 text-white px-6 py-2 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                        >
                          Réserver
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
            ))}
            </motion.div>
          </AnimatePresence>
          </div>
      </div>

    </div>
  );
};

export default Search; 