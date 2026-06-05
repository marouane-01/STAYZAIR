import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useSpring } from 'framer-motion';

const Blog = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const springConfig = { stiffness: 100, damping: 30 };
  const springX = useSpring(0, springConfig);
  const springY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const moveX = clientX - window.innerWidth / 2;
      const moveY = clientY - window.innerHeight / 2;
      setMousePosition({ x: moveX, y: moveY });
      springX.set(moveX);
      springY.set(moveY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [springX, springY]);

  // Sample blog posts data
  const blogPosts = [
    {
      id: 1,
      title: 'Top 10 des Pépites Cachées pour vos Prochaines Vacances',
      excerpt: 'Découvrez ces destinations incroyables hors des sentiers battus qui offrent des expériences inoubliables...',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
      date: '15 Mars 2024',
      author: 'Sophie Laurier',
      readTime: '5 min de lecture'
    },
    {
      id: 2,
      title: 'Comment Trouver la Location de Vacances Parfaite',
      excerpt: 'Apprenez les conseils essentiels pour trouver la location de vacances idéale qui correspond à vos besoins et à votre budget...',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750',
      date: '10 Mars 2024',
      author: 'Marc Benali',
      readTime: '4 min de lecture'
    },
    {
      id: 3,
      title: 'Voyage Durable : Hébergements Écologiques',
      excerpt: 'Découvrez comment rendre vos voyages plus durables en choisissant des hébergements respectueux de l\'environnement...',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
      date: '5 Mars 2024',
      author: 'Émilie Fontaine',
      readTime: '6 min de lecture'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0339] via-[#1B0B4B] to-[#4B1167] relative overflow-hidden">
      {/* Enhanced Cosmic Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Cosmic Core */}
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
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

        {/* Nebula Effect */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 20% 20%, rgba(250, 204, 21, 0.15) 0%, transparent 30%),
              radial-gradient(circle at 80% 80%, rgba(217, 70, 239, 0.15) 0%, transparent 30%),
              radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.15) 0%, transparent 50%)
            `,
            filter: 'blur(30px)',
          }}
        />

        {/* Enhanced Star Field */}
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={`star-${i}`}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1],
              boxShadow: [
                '0 0 4px #fff, 0 0 8px #fff',
                '0 0 8px #fff, 0 0 16px #fff',
                '0 0 4px #fff, 0 0 8px #fff'
              ]
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            className="absolute w-[2px] h-[2px] bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Shooting Stars */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`shooting-star-${i}`}
            animate={{
              x: ['-100%', '200%'],
              y: ['-100%', '200%'],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2 + i * 0.5,
              repeat: Infinity,
              delay: i * 5,
              ease: "easeInOut"
            }}
            className="absolute w-[3px] h-[3px]"
            style={{
              background: 'linear-gradient(45deg, #FAC21B, #D946EF, #0EA5E9)',
              boxShadow: `
                0 0 4px #FAC21B,
                0 0 8px #D946EF,
                0 0 12px #0EA5E9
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

        {/* Enhanced Cosmic Grid */}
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
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative pt-32 pb-12 text-center text-white"
        >
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#FAC21B] via-[#D946EF] to-[#0EA5E9]"
          >
            Blog de Voyage
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-300 max-w-2xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Découvrez des conseils de voyage, des guides de destinations et des connaissances d'initiés pour rendre votre prochain voyage inoubliable
          </motion.p>
        </motion.div>

        {/* Blog Posts */}
        <div className="container mx-auto px-4 py-12">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * index }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-300">
                  <div className="relative h-48">
                    <img
                      src={post.image}
                      loading="lazy"
                      decoding="async"
                      alt={post.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0339]/80 via-transparent to-transparent"></div>
                    <div className="absolute top-2 right-2 bg-white/20 backdrop-blur-md px-2 py-1 rounded-full text-sm font-semibold text-white">
                      {post.readTime}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-300 mb-2">
                      <span>{post.date}</span>
                      <span className="mx-2">•</span>
                      <span>Par {post.author}</span>
                    </div>
                    <h2 className="text-xl font-bold mb-3 text-white group-hover:text-[#FAC21B] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-300 mb-4">{post.excerpt}</p>
                    <Link
                      to={`/blog/${post.id}`}
                      className="inline-block text-[#D946EF] hover:text-[#FAC21B] font-medium transition-colors"
                    >
                      Lire la suite →
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Newsletter Signup */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16 bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 max-w-2xl mx-auto border border-white/20"
          >
            <h2 className="text-2xl font-bold text-center mb-4 text-white">Abonnez-vous à Notre Newsletter</h2>
            <p className="text-gray-300 text-center mb-6">
              Recevez les derniers conseils de voyage et des offres exclusives directement dans votre boîte de réception
            </p>
            <form className="flex flex-col md:flex-row gap-4">
              <input
                type="email"
                placeholder="Entrez votre email"
                className="flex-1 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:ring-2 focus:ring-[#D946EF] focus:border-[#D946EF] text-white placeholder-gray-400"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="bg-gradient-to-r from-[#FAC21B] via-[#D946EF] to-[#0EA5E9] text-white px-6 py-2 rounded-xl hover:shadow-lg transition-all duration-300 relative overflow-hidden group"
              >
                <span className="relative z-10">S'abonner</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#D946EF] via-[#0EA5E9] to-[#FAC21B] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ x: '100%' }}
                  whileHover={{ x: '-100%' }}
                  transition={{ duration: 0.5 }}
                />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Blog; 