import React from 'react';
import { FiStar, FiHeart, FiMapPin } from 'react-icons/fi';
import { motion } from 'framer-motion';

const CityCard = ({ 
  city, 
  district, 
  image, 
  rating, 
  propertyCount, 
  startingPrice, 
  popularDistricts,
  pointsOfInterest 
}) => {
  return (
    <motion.div 
      className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={city} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/50" />
        
        {/* City Info Overlay */}
        <div className="absolute bottom-4 left-4 text-white">
          <h2 className="text-2xl font-bold">{city}</h2>
          <p className="text-sm opacity-90">{district}</p>
        </div>

        {/* Rating */}
        <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full flex items-center space-x-1">
          <FiStar className="text-yellow-400 fill-current" />
          <span className="font-semibold">{rating}</span>
        </div>

        {/* Favorite Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="absolute top-4 left-4 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center"
        >
          <FiHeart className="text-gray-600 hover:text-red-500 transition-colors" />
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Property Count & Price */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">{propertyCount} propriétés</span>
          <span className="text-blue-600 font-semibold">
            à partir de {startingPrice} MAD
          </span>
        </div>

        {/* Popular Districts */}
        <div>
          <h3 className="text-gray-700 font-medium mb-2">Quartiers populaires</h3>
          <div className="flex flex-wrap gap-2">
            {popularDistricts.map((district, index) => (
              <span 
                key={index}
                className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600"
              >
                {district}
              </span>
            ))}
          </div>
        </div>

        {/* Points of Interest */}
        <div>
          <h3 className="text-gray-700 font-medium mb-2">Points d'intérêt</h3>
          <div className="flex items-center space-x-2 text-gray-500 text-sm">
            <FiMapPin className="flex-shrink-0" />
            <p className="truncate">
              {pointsOfInterest.join(' • ')}
            </p>
          </div>
        </div>

        {/* Explore Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
        >
          <span>Explorer {city}</span>
          <svg 
            className="w-4 h-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5l7 7-7 7" 
            />
          </svg>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default CityCard; 