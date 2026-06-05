import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCalendar, FiCheck, FiAlertCircle, FiMoon, FiUsers, FiUser, FiMail, FiPhone, FiCreditCard, FiMapPin, FiHome } from 'react-icons/fi';
import DatePicker from 'react-datepicker';
import { format, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';
import "react-datepicker/dist/react-datepicker.css";

const BookingModal = ({ property, isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [guests, setGuests] = useState(1);
  const [totalNights, setTotalNights] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  
  // Form data
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    specialRequests: ''
  });

  const disabledDates = useMemo(() => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 90; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      if (Math.random() < 0.2) {
        dates.push(date);
      }
    }
    return dates;
  }, []);

  // Calculate total when dates change
  useEffect(() => {
    if (checkInDate && checkOutDate) {
      const nights = differenceInDays(checkOutDate, checkInDate);
        setTotalNights(nights);
      const pricePerNight = parseInt(property?.price?.match(/\d+/)?.[0] || 0);
        setTotalPrice(nights * pricePerNight);
    }
  }, [checkInDate, checkOutDate, property]);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      setCheckInDate(null);
      setCheckOutDate(null);
      setGuests(1);
      setErrors({});
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        specialRequests: ''
      });
    }
  }, [isOpen]);

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!checkInDate) newErrors.checkIn = 'Date d\'arrivée requise';
      if (!checkOutDate) newErrors.checkOut = 'Date de départ requise';
      if (checkInDate && checkOutDate && checkOutDate <= checkInDate) {
        newErrors.checkOut = 'La date de départ doit être après l\'arrivée';
      }
      if (guests < 1) newErrors.guests = 'Au moins 1 invité requis';
      if (guests > property?.maxOccupancy) {
        newErrors.guests = `Maximum ${property.maxOccupancy} invités`;
      }
    }

         if (step === 2) {
       if (!formData.firstName.trim()) newErrors.firstName = 'Prénom requis';
       if (!formData.lastName.trim()) newErrors.lastName = 'Nom requis';
       if (!formData.email.trim()) newErrors.email = 'Email requis';
       if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
         newErrors.email = 'Email invalide';
       }
       if (!formData.phone.trim()) {
         newErrors.phone = 'Téléphone requis';
       } else if (formData.phone.length !== 9) {
         newErrors.phone = 'Le numéro doit contenir 9 chiffres';
       } else if (!formData.phone.startsWith('6') && !formData.phone.startsWith('7')) {
         newErrors.phone = 'Le numéro doit commencer par 6 ou 7';
       }
     }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(currentStep - 1);
    setErrors({});
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
      }
  };

  const handleSubmit = async () => {
    if (!validateStep(2)) return;

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Here you would normally send the booking data to your backend
      const bookingData = {
        property: property.id,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        guests,
        totalPrice,
        customer: formData
      };
      
      // Show success message
      setCurrentStep(3);
    } catch (error) {
      console.error('Booking error:', error);
      setErrors({ submit: 'Erreur lors de la réservation. Veuillez réessayer.' });
    } finally {
      setIsLoading(false);
    }
  };

  const isDateDisabled = (date) => {
    return disabledDates.some(disabledDate => 
      disabledDate.toDateString() === date.toDateString()
    );
  };

  if (!property) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden my-8"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative p-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-colors"
              >
                <FiX className="w-6 h-6" />
              </button>
              <div className="pr-12">
                <h2 className="text-2xl font-bold mb-2">
                Réserver {property.name}
              </h2>
                <p className="text-emerald-100 flex items-center">
                  <FiMapPin className="w-4 h-4 mr-2" />
                  {property.location}
                </p>
              </div>
              
              {/* Progress Steps */}
              <div className="flex items-center mt-6 space-x-4">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                      ${currentStep >= step 
                        ? 'bg-white text-emerald-600' 
                        : 'bg-emerald-400 text-white'}
                    `}>
                      {step < currentStep ? <FiCheck className="w-4 h-4" /> : step}
                    </div>
                    {step < 3 && (
                      <div className={`
                        w-12 h-0.5 mx-2
                        ${currentStep > step ? 'bg-white' : 'bg-emerald-400'}
                      `} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Step 1: Date Selection */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                      Sélectionnez vos dates et le nombre d'invités
                    </h3>
                    
                    {/* Property Info */}
                    <div className="bg-emerald-50 rounded-xl p-4 mb-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <FiHome className="w-5 h-5 text-emerald-600" />
                          <div>
                            <div className="font-medium text-gray-900">{property.type}</div>
                            <div className="text-sm text-gray-600">
                              {property.bedrooms} chambre{property.bedrooms > 1 ? 's' : ''} • 
                              {property.bathrooms} SDB • 
                              {property.surface} m²
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-emerald-600">{property.price}</div>
                          <div className="text-sm text-gray-500">par nuit</div>
                        </div>
                      </div>
                    </div>

                    {/* Date Selection */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date d'arrivée
                        </label>
                        <DatePicker
                          selected={checkInDate}
                          onChange={setCheckInDate}
                          selectsStart
                          startDate={checkInDate}
                          endDate={checkOutDate}
                          minDate={new Date()}
                          excludeDates={disabledDates}
                          placeholderText="Sélectionner la date"
                          dateFormat="dd/MM/yyyy"
                          locale={fr}
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                            errors.checkIn ? 'border-red-300' : 'border-gray-300'
                          }`}
                        />
                        {errors.checkIn && (
                          <p className="text-red-500 text-sm mt-1 flex items-center">
                            <FiAlertCircle className="w-4 h-4 mr-1" />
                            {errors.checkIn}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date de départ
                        </label>
                        <DatePicker
                          selected={checkOutDate}
                          onChange={setCheckOutDate}
                          selectsEnd
                          startDate={checkInDate}
                          endDate={checkOutDate}
                          minDate={checkInDate || new Date()}
                          excludeDates={disabledDates}
                          placeholderText="Sélectionner la date"
                          dateFormat="dd/MM/yyyy"
                          locale={fr}
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                            errors.checkOut ? 'border-red-300' : 'border-gray-300'
                          }`}
                        />
                        {errors.checkOut && (
                          <p className="text-red-500 text-sm mt-1 flex items-center">
                            <FiAlertCircle className="w-4 h-4 mr-1" />
                            {errors.checkOut}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Guests Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nombre d'invités (max: {property.maxOccupancy})
                      </label>
                      <div className="flex items-center space-x-4">
                        <button
                          type="button"
                          onClick={() => setGuests(Math.max(1, guests - 1))}
                          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                          disabled={guests <= 1}
                        >
                          -
                        </button>
                        <div className="flex items-center space-x-2">
                          <FiUsers className="w-5 h-5 text-emerald-600" />
                          <span className="text-lg font-medium w-8 text-center">{guests}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setGuests(Math.min(property.maxOccupancy, guests + 1))}
                          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                          disabled={guests >= property.maxOccupancy}
                        >
                          +
                        </button>
                      </div>
                      {errors.guests && (
                        <p className="text-red-500 text-sm mt-1 flex items-center">
                          <FiAlertCircle className="w-4 h-4 mr-1" />
                          {errors.guests}
                        </p>
                      )}
                    </div>

                    {/* Booking Summary */}
                    {checkInDate && checkOutDate && totalNights > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-gray-50 rounded-xl p-4"
                      >
                        <h4 className="font-semibold text-gray-900 mb-3">Résumé</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Du {format(checkInDate, 'dd/MM/yyyy', { locale: fr })}</span>
                            <span>Au {format(checkOutDate, 'dd/MM/yyyy', { locale: fr })}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="flex items-center">
                              <FiMoon className="w-4 h-4 mr-1" />
                              {totalNights} nuit{totalNights > 1 ? 's' : ''}
                            </span>
                            <span>{guests} invité{guests > 1 ? 's' : ''}</span>
                          </div>
                          <div className="flex justify-between font-semibold text-lg pt-2 border-t">
                            <span>Total</span>
                            <span className="text-emerald-600">{totalPrice} MAD</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleNextStep}
                      disabled={!checkInDate || !checkOutDate || totalNights <= 0}
                      className={`px-8 py-3 rounded-xl font-medium transition-colors ${
                        checkInDate && checkOutDate && totalNights > 0
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      Continuer
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Personal Information */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-semibold text-gray-900">
                    Informations personnelles
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Prénom *
                      </label>
                      <div className="relative">
                        <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                            errors.firstName ? 'border-red-300' : 'border-gray-300'
                          }`}
                          placeholder="Votre prénom"
                        />
                      </div>
                      {errors.firstName && (
                        <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nom *
                      </label>
                      <div className="relative">
                        <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                            errors.lastName ? 'border-red-300' : 'border-gray-300'
                          }`}
                          placeholder="Votre nom"
                        />
                      </div>
                      {errors.lastName && (
                        <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <div className="relative">
                        <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                            errors.email ? 'border-red-300' : 'border-gray-300'
                          }`}
                          placeholder="votre@email.com"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                      )}
                    </div>

                                         <div>
                       <label className="block text-sm font-medium text-gray-700 mb-2">
                         Téléphone *
                       </label>
                       <div className="relative">
                         <div className="flex">
                           <div className="flex items-center px-4 py-3 bg-emerald-50 border border-r-0 border-emerald-200 rounded-l-xl text-emerald-700 font-medium">
                             <FiPhone className="w-4 h-4 mr-2" />
                             +212
                           </div>
                           <input
                             type="tel"
                             value={formData.phone}
                             onChange={(e) => {
                               const value = e.target.value.replace(/\D/g, ''); // Garde seulement les chiffres
                               if (value.length <= 9) { // Limite à 9 chiffres pour les numéros marocains
                                 // Formatage automatique du numéro pendant la saisie
                                 let formattedValue = value;
                                 if (value.length > 1) {
                                   formattedValue = value.replace(/(\d{1})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
                                 }
                                 handleInputChange('phone', value);
                               }
                             }}
                             className={`w-full px-4 py-3 border rounded-r-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono text-lg tracking-wider ${
                               errors.phone ? 'border-red-300' : 'border-gray-300'
                             }`}
                             placeholder="6 12 34 56 78"
                             maxLength="9"
                           />
                         </div>
                       </div>
                       {formData.phone && (
                         <div className="mt-2 text-sm text-gray-600">
                           <span className="font-medium">Numéro complet:</span> +212 {formData.phone.replace(/(\d{1})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5')}
                         </div>
                       )}
                       {errors.phone && (
                         <p className="text-red-500 text-sm mt-1 flex items-center">
                           <FiAlertCircle className="w-4 h-4 mr-1" />
                           {errors.phone}
                         </p>
                       )}
                     </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Adresse
                      </label>
                      <input
                        type="text"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="Votre adresse"
                  />
                </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ville
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="Votre ville"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Demandes spéciales
                    </label>
                    <textarea
                      value={formData.specialRequests}
                      onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="Avez-vous des demandes particulières ? (optionnel)"
                    />
                  </div>

                  {errors.submit && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                      <p className="text-red-600 flex items-center">
                        <FiAlertCircle className="w-5 h-5 mr-2" />
                        {errors.submit}
                      </p>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <button
                      onClick={handlePrevStep}
                      className="px-8 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      Retour
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={isLoading}
                      className={`px-8 py-3 rounded-xl font-medium transition-colors flex items-center space-x-2 ${
                        isLoading
                          ? 'bg-gray-400 text-white cursor-not-allowed'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700'
                      }`}
                    >
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          <span>Traitement...</span>
                        </>
                      ) : (
                        <>
                          <FiCreditCard className="w-5 h-5" />
                          <span>Confirmer la réservation</span>
                        </>
                      )}
                    </button>
                </div>
                </motion.div>
              )}

              {/* Step 3: Confirmation */}
              {currentStep === 3 && (
                  <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6"
                >
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                    <FiCheck className="w-10 h-10 text-emerald-600" />
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      Réservation confirmée !
                    </h3>
                    <p className="text-gray-600">
                      Votre réservation a été envoyée avec succès. Vous recevrez un email de confirmation sous peu.
                    </p>
                  </div>

                  <div className="bg-emerald-50 rounded-xl p-6 text-left">
                    <h4 className="font-semibold text-emerald-800 mb-4">Détails de votre réservation</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Propriété:</span>
                        <span className="font-medium">{property.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Dates:</span>
                        <span className="font-medium">
                          {checkInDate && format(checkInDate, 'dd/MM/yyyy', { locale: fr })} - {checkOutDate && format(checkOutDate, 'dd/MM/yyyy', { locale: fr })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Durée:</span>
                        <span className="font-medium">{totalNights} nuit{totalNights > 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Invités:</span>
                        <span className="font-medium">{guests} personne{guests > 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex justify-between font-semibold text-lg pt-2 border-t border-emerald-200">
                        <span>Total:</span>
                        <span className="text-emerald-600">{totalPrice} MAD</span>
                      </div>
                    </div>
                  </div>

                <button
                    onClick={onClose}
                    className="px-8 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors"
                  >
                    Fermer
                </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal; 