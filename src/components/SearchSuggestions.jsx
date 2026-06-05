import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMapPin, FiHome } from 'react-icons/fi';

const SearchSuggestions = ({ suggestions, onSelect, onClose }) => {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
      >
        <div className="max-h-[400px] overflow-y-auto">
          {suggestions.map((suggestion) => (
            <motion.button
              key={suggestion.id}
              type="button"
              onClick={() => {
                onSelect(suggestion);
                onClose && onClose();
              }}
              className="w-full p-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-0 transition-all duration-200 flex items-center gap-3"
              whileHover={{ backgroundColor: 'rgb(249, 250, 251)' }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex-shrink-0">
                <FiMapPin className="w-5 h-5 text-gray-400" />
                      </div>
              <div className="flex-grow">
                <div className="font-medium text-gray-900">{suggestion.name}</div>
                {suggestion.region && (
                  <div className="text-sm text-gray-500">{suggestion.region}</div>
                    )}
                  {suggestion.properties && (
                    <div className="mt-1 flex items-center text-xs text-gray-500">
                    <FiHome className="w-4 h-4 mr-1" />
                      {suggestion.properties} propriétés
                    </div>
                  )}
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SearchSuggestions; 