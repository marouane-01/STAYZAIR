import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiUsers, FiSearch } from 'react-icons/fi';
import DatePicker from 'react-datepicker';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import "react-datepicker/dist/react-datepicker.css";
import '../styles/datepicker.css';

const SearchBar = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [arrivalDate, setArrivalDate] = useState(null);
  const [departureDate, setDepartureDate] = useState(null);
  const [travelers, setTravelers] = useState(1);
  const [activeInput, setActiveInput] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!destination.trim()) {
      setError('Veuillez entrer une destination');
      return;
    }
    if (!arrivalDate) {
      setError('Veuillez sélectionner une date d\'arrivée');
      return;
    }
    if (!departureDate) {
      setError('Veuillez sélectionner une date de départ');
      return;
    }
    if (departureDate <= arrivalDate) {
      setError('La date de départ doit être après la date d\'arrivée');
      return;
    }
      
      // Create search params
      const searchParams = new URLSearchParams({
      destination: destination.trim(),
      arrival: format(arrivalDate, 'yyyy-MM-dd'),
      departure: format(departureDate, 'yyyy-MM-dd'),
      travelers: travelers.toString()
    });

    // Navigate to properties page with search params
    navigate(`/properties?${searchParams.toString()}`);
  };

  const inputClasses = (inputName) => `
    relative flex items-center w-full bg-white/10 backdrop-blur-md
    border border-white/20 rounded-xl px-3 py-2.5 sm:px-4 sm:py-3
    focus-within:border-sky-400/50 focus-within:shadow-[0_0_20px_rgba(56,189,248,0.2)]
    transition-all duration-300
    ${activeInput === inputName ? 'shadow-[0_0_20px_rgba(56,189,248,0.2)]' : ''}
    ${error ? 'border-red-400/50' : ''}
  `;

  const iconClasses = "w-4 h-4 sm:w-5 sm:h-5 text-white/70 group-hover:text-sky-400 transition-colors duration-300";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative w-full max-w-6xl mx-auto px-4 sm:px-6"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/20 backdrop-blur-xl rounded-2xl"></div>
      
      <form 
        onSubmit={handleSearch}
        className="relative flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl"
      >
        {error && (
          <div className="absolute -top-12 left-0 right-0 bg-red-500/90 text-white px-4 py-2 rounded-lg text-sm text-center">
            {error}
          </div>
        )}

        {/* Destination Input */}
        <div className={`group flex-1 ${inputClasses('destination')}`}>
          <FiMapPin className={iconClasses} />
                <input
                  type="text"
                  placeholder="Où souhaitez-vous aller ?"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            onFocus={() => setActiveInput('destination')}
            onBlur={() => setActiveInput(null)}
            className="w-full bg-transparent border-none outline-none px-2 sm:px-3 text-sm sm:text-base text-white placeholder-white/70"
          />
          </div>

        {/* Dates Container */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          {/* Arrival Date */}
          <div className={`group flex-1 ${inputClasses('arrival')}`}>
            <FiCalendar className={iconClasses} />
            <DatePicker
              selected={arrivalDate}
              onChange={date => setArrivalDate(date)}
              placeholderText="Date d'arrivée"
              className="w-full bg-transparent border-none outline-none px-2 sm:px-3 text-sm sm:text-base text-white placeholder-white/70 cursor-pointer"
              onFocus={() => setActiveInput('arrival')}
              onBlur={() => setActiveInput(null)}
              minDate={new Date()}
              dateFormat="dd/MM/yyyy"
            />
          </div>

          {/* Departure Date */}
          <div className={`group flex-1 ${inputClasses('departure')}`}>
            <FiCalendar className={iconClasses} />
            <DatePicker
              selected={departureDate}
              onChange={date => setDepartureDate(date)}
              placeholderText="Date de départ"
              className="w-full bg-transparent border-none outline-none px-2 sm:px-3 text-sm sm:text-base text-white placeholder-white/70 cursor-pointer"
              onFocus={() => setActiveInput('departure')}
              onBlur={() => setActiveInput(null)}
              minDate={arrivalDate || new Date()}
              dateFormat="dd/MM/yyyy"
            />
          </div>
        </div>

        {/* Bottom Container */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          {/* Travelers */}
          <div className={`group flex-1 ${inputClasses('travelers')}`}>
            <FiUsers className={iconClasses} />
            <select
              value={travelers}
              onChange={(e) => setTravelers(Number(e.target.value))}
              onFocus={() => setActiveInput('travelers')}
              onBlur={() => setActiveInput(null)}
              className="w-full bg-transparent border-none outline-none px-2 sm:px-3 text-sm sm:text-base text-white appearance-none cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                <option key={num} value={num} className="text-gray-900">
                  {num} {num === 1 ? 'Voyageur' : 'Voyageurs'}
                </option>
              ))}
            </select>
          </div>

          {/* Search Button */}
                        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full sm:w-auto px-6 py-2.5 sm:py-3 bg-gradient-to-r from-sky-500 to-blue-600 
                     text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30
                     hover:shadow-blue-500/40 hover:from-sky-600 hover:to-blue-700
                     transition-all duration-300 flex items-center justify-center gap-2
                     text-sm sm:text-base"
          >
            <FiSearch className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Rechercher</span>
                        </motion.button>
                    </div>
      </form>
          </motion.div>
  );
};

export default SearchBar;