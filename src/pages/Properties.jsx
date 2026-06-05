import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHome, FiMapPin, FiMaximize, FiGrid, FiHeart, FiSearch, FiX, FiCalendar, FiCheck, FiPhone, FiMail, FiUsers } from 'react-icons/fi';
import { useSearchParams } from 'react-router-dom';
import BookingModal from '../components/BookingModal';

const PropertyGallery = ({ images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  return (
    <div className="relative group">
      <img
        src={Array.isArray(images) ? images[currentImageIndex] : images}
        alt="Propriété"
        loading="lazy"
        decoding="async"
        className="w-full h-72 object-cover rounded-t-3xl"
      />
      {Array.isArray(images) && images.length > 1 && (
        <>
          <button
            onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Image précédente"
          >
            ←
          </button>
          <button
            onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Image suivante"
          >
            →
          </button>
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                aria-label={`Image ${index + 1}`}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const PropertyDetailsModal = ({ property, onClose, favorites, toggleFavorite, setBookingProperty }) => (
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
      {/* Image Gallery */}
      <div className="relative h-96">
        <PropertyGallery images={property.image} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent pointer-events-none"></div>
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(property.id);
            }}
            className="p-2 rounded-full bg-black/20 hover:bg-black/40 transition-colors"
            aria-label={favorites.includes(property.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          >
            <FiHeart
              className={`w-6 h-6 transition-colors ${
                favorites.includes(property.id)
                  ? 'text-red-500 fill-red-500'
                  : 'text-white hover:text-red-500'
              }`}
            />
          </button>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-black/20 hover:bg-black/40 transition-colors"
            aria-label="Fermer"
          >
            <FiX className="w-6 h-6 text-white" />
          </button>
        </div>
        <div className="absolute bottom-4 left-4">
          <h2 className="text-3xl font-bold text-white mb-2">{property.name}</h2>
          <div className="flex items-center text-white/90">
            <FiMapPin className="w-5 h-5 mr-2" />
            {property.location}
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-3xl font-bold text-emerald-600">{property.price}</div>
            <div className="text-gray-500">Prix par nuit</div>
          </div>
          <div className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full font-medium">
            {property.type}
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Description</h3>
          <p className="text-gray-600 leading-relaxed whitespace-pre-line">
            {property.description}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center text-emerald-600 mb-2">
              <FiMaximize className="w-5 h-5 mr-2" />
              Surface
            </div>
            <div className="text-xl font-bold text-gray-900">{property.surface} m²</div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center text-emerald-600 mb-2">
              <FiGrid className="w-5 h-5 mr-2" />
              Chambres
            </div>
            <div className="text-xl font-bold text-gray-900">{property.bedrooms}</div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center text-emerald-600 mb-2">
              <FiHome className="w-5 h-5 mr-2" />
              Salles de bain
            </div>
            <div className="text-xl font-bold text-gray-900">{property.bathrooms}</div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center text-emerald-600 mb-2">
              <FiUsers className="w-5 h-5 mr-2" />
              Capacité
            </div>
            <div className="text-xl font-bold text-gray-900">{property.maxOccupancy} pers.</div>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Équipements et Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(property.amenities).map(([category, items]) => (
              <div key={category} className="space-y-4">
                <h4 className="font-semibold text-emerald-700 capitalize">
                  {category === 'general' ? 'Général' :
                   category === 'kitchen' ? 'Cuisine' :
                   category === 'entertainment' ? 'Divertissement' :
                   category === 'bathroom' ? 'Salle de bain' :
                   category === 'outdoor' ? 'Extérieur' :
                   category === 'cleaning' ? 'Services' : category}
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {items.map((item, index) => (
                    <div key={index} className="flex items-center text-gray-600">
                      <FiCheck className="w-5 h-5 text-emerald-500 mr-2" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8 p-6 bg-emerald-50 rounded-2xl">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Caractéristiques supplémentaires</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="flex items-center text-gray-600">
              <FiCheck className="w-5 h-5 text-emerald-500 mr-2" />
              {property.parking ? 'Parking disponible' : 'Sans parking'}
            </div>
            <div className="flex items-center text-gray-600">
              <FiCheck className="w-5 h-5 text-emerald-500 mr-2" />
              {property.furnished ? 'Meublé' : 'Non meublé'}
            </div>
            <div className="flex items-center text-gray-600">
              <FiCheck className="w-5 h-5 text-emerald-500 mr-2" />
              {property.floor ? `Étage ${property.floor}` : 'Rez-de-chaussée'}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Contacter l'agent</h3>
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:+212660408470"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors"
            >
              <FiPhone className="w-5 h-5" />
              Appeler
            </a>
            <a
              href="mailto:contact@stayzair.com"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border-2 border-emerald-600 text-emerald-600 rounded-xl hover:bg-emerald-50 transition-colors"
            >
              <FiMail className="w-5 h-5" />
              Email
            </a>
            <button
              onClick={() => {
                onClose();
                setBookingProperty(property);
              }}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-emerald-100 text-emerald-700 rounded-xl hover:bg-emerald-200 transition-colors"
            >
              <FiCalendar className="w-5 h-5" />
              Réserver
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const Properties = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [bookingProperty, setBookingProperty] = useState(null);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('propertyFavorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });
  const [filters, setFilters] = useState({
    priceRange: [0, 10000000],
    minRooms: 0,
    minSurface: 0,
    features: []
  });

  // Scroll progress indicator
  const [scrollProgress, setScrollProgress] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('propertyFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Get search parameters and filter properties
  useEffect(() => {
    const destination = searchParams.get('destination');
    const arrival = searchParams.get('arrival');
    const departure = searchParams.get('departure');
    const travelers = searchParams.get('travelers');

    if (destination) {
      setSearchTerm(destination);
    }

    // Filter properties based on search parameters and active tab
    let filtered = Object.values(properties).flat();

    // Filter by property type (tab)
    if (activeTab !== 'all') {
      filtered = filtered.filter(property => property.type.toLowerCase().includes(activeTab.toLowerCase()));
    }

    // Filter by search parameters
    if (destination) {
      filtered = filtered.filter(property => 
        property.name.toLowerCase().includes(destination.toLowerCase()) ||
        property.location.toLowerCase().includes(destination.toLowerCase())
      );
    }

    if (travelers) {
      const numTravelers = parseInt(travelers);
      filtered = filtered.filter(property => property.maxOccupancy >= numTravelers);
    }

    setFilteredProperties(filtered);
  }, [searchParams, activeTab]);

  const toggleFavorite = (propertyId) => {
    setFavorites(prevFavorites => {
      if (prevFavorites.includes(propertyId)) {
        return prevFavorites.filter(id => id !== propertyId);
      } else {
        return [...prevFavorites, propertyId];
      }
    });
  };

  const properties = {
    studios: Array(8).fill(null).map((_, index) => ({
      id: `studio-${index + 1}`,
      name: [
        'Studio Confort & Luxe',
        'Studio chic au Coeur de Casablanca | Pres Radisson',
                  'Studio Chic près du CFC, Maarif | Près de toutes les commodités',
        'La Parenthèse',
        'Le Carré d\'Art',
        'L\'Écrin Modern',
        'Le Studio Chic',
        'L\'Espace Zen'
      ][index],
      type: 'Studio',
      location: 'Casablanca, Gauthier',
      price: '700 MAD/nuit',
      surface: 45,
      rooms: 1,
      bathrooms: 1,
      bedrooms: 1,
      maxOccupancy: 2,
      parking: true,
      furnished: true,
      floor: index + 1,
      image: [
        [
        '/images/Pic Studio Confort & Luxe.webp',
          '/images/Studio Confort & Luxe2.webp',
          '/images/Studio Confort & Luxe3.webp'
        ],
        [
          '/images/Studio chic au Coeur de Casablanca  Pres Radisson.webp',
          '/images/Studio chic au Coeur de Casablanca  Pres Radisson1.webp',
          '/images/Studio chic au Coeur de Casablanca  Pres Radisson2.webp'
        ],
        [
          '/images/Studio Chic près du CFC, Maarif  Près de toutes les commodités.webp',
          '/images/Studio Chic près du CFC, Maarif  Près de toutes les commodités1.webp',
          '/images/Studio Chic près du CFC, Maarif  Près de toutes les commodités2.webp'
        ],
        [
        'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?ixlib=rb-4.0.3',
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3'
        ],
        [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3',
          'https://images.unsplash.com/photo-1541123356219-284ebe98ae3b?ixlib=rb-4.0.3'
        ],
        [
        'https://images.unsplash.com/photo-1541123356219-284ebe98ae3b?ixlib=rb-4.0.3',
          'https://images.unsplash.com/photo-1630699144867-37acec97df5a?ixlib=rb-4.0.3'
        ],
        [
        'https://images.unsplash.com/photo-1630699144867-37acec97df5a?ixlib=rb-4.0.3',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3'
        ],
        [
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3',
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3'
        ]
      ][index],
      features: [
        'Meublé',
        'Internet Fibre',
        'Climatisation',
        'Smart TV',
        'Cuisine équipée',
        'Salle de bain moderne',
        'Eau chaude',
        'Sécurité 24/7'
      ],
      amenities: {
        general: ['Ascenseur', 'Interphone', 'Gardiennage'],
        kitchen: ['Réfrigérateur', 'Micro-ondes', 'Plaques de cuisson'],
        entertainment: ['TV LED', 'WiFi haut débit', 'Netflix'],
        bathroom: ['Douche à l\'italienne', 'Sèche-cheveux', 'Serviettes'],
        outdoor: ['Balcon', 'Vue dégagée'],
        cleaning: ['Service de ménage', 'Draps fournis']
      },
      description: [
        'Bienvenue dans notre studio alliant confort et luxe, en plein cœur de Casablanca, à Gauthier. Un espace chaleureux et soigneusement aménagé pour rendre votre séjour inoubliable',
        'Studio de luxe au cœur de Gauthier, à deux pas de l\'hôtel Radisson. Idéal pour les voyageurs d\'affaires ou les vacanciers en quête d\'un séjour premium avec des équipements modernes et un emplacement privilégié',
                  'Découvrez notre studio chic situé dans le quartier animé de Maarif, à deux pas du Casablanca Finance City. Profitez d\'un espace moderne et élégant, idéal pour les voyageurs d\'affaires ou de loisirs. Vous serez à proximité de toutes les commodités: restaurants, boutiques et transports en commun. Détendez-vous dans un cadre confortable et pratique, parfait pour explorer la ville !',
        'Une parenthèse de douceur dans le quotidien',
        'L\'art de vivre dans un espace contemporain',
        'Un écrin moderne aux finitions raffinées',
        'Le chic à l\'état pur dans un studio d\'exception',
        'Un espace zen pour votre bien-être'
      ][index]
    })),
    appartements: [
      // 8 appartements avec 2 suites
      ...Array(8).fill(null).map((_, index) => ({
        id: `appart-suite2-${index + 1}`,
        name: [
          'Appartement Bahia Golf Beach Bouznika|Plage & Golf',
          'Appartement Chic au Cœur de la Ville, Beauséjour !',
          'Appartement-Luxe Ain Diab',
          'Appartement - El Mansouria',
          'Appartement - 2Mars',
          'Le Pavillon',
          'Appartement | CFC| Haut Étage & Calme',
          'Le Pavillon Royal'
        ][index],
        type: 'Appartement Suite',
        location: [
          'Casablanca, Maroc',
          'Casablanca, Maroc', 
          'Casablanca, Maroc',
          'El Mansouria, Maroc',
          'Casablanca, Maroc',
          'Casablanca, Maroc',
          'Casablanca, Maroc',
          'Casablanca, Maroc'
        ][index],
        price: '1500 MAD/nuit',
        surface: 120,
        rooms: 4,
        bathrooms: 2,
        bedrooms: [2, 2, 2, 1, 2, 2, 2, 2][index],
        maxOccupancy: [4, 4, 4, 3, 4, 4, 4, 4][index],
        parking: true,
        furnished: true,
        floor: index + 2,
        image: [
          [
            '/images/Pic Appartement Bahia Golf Beach.webp',
            '/images/Appartement Bahia Golf Beach BouznikaPlage & Golf1.webp',
            '/images/Appartement Bahia Golf Beach BouznikaPlage & Golf2.webp'
          ],
          [
            '/images/Appartement Chic au Cœur de la Ville, Beauséjour !.webp',
            '/images/Appartement Chic au Cœur de la Ville, Beauséjour !1.webp',
            '/images/Appartement Chic au Cœur de la Ville, Beauséjour !2.webp'
          ],
          [
            '/images/Appartement-Luxe Ain Diab1.webp',
            '/images/Appartement-Luxe Ain Diab2.webp',
            '/images/Appartement-Luxe Ain Diab3.webp'
          ],
          [
            '/images/Appartement - El Mansouria1.webp',
            '/images/Appartement - El Mansouria2.webp',
            '/images/Appartement - El Mansouria3.webp'
          ],
          [
            '/images/Appartement - 2Mars1.webp',
            '/images/Appartement - 2Mars2.webp',
            '/images/Appartement - 2Mars3.webp'
          ],
          [
          'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3',
            'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-4.0.3'
          ],
          [
            '/images/Appartement  CFC Haut Étage & Calme1.webp',
            '/images/Appartement  CFC Haut Étage & Calme2.webp',
            '/images/Appartement  CFC Haut Étage & Calme3.webp'
          ],
          [
            'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?ixlib=rb-4.0.3',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3'
          ]
        ][index],
        features: [
          '2 Suites',
          'Vue mer',
          'Terrasse',
          'Service hôtelier',
          'Cuisine américaine',
          'Salon spacieux',
          'Dressing',
          'Climatisation centralisée'
        ],
        amenities: {
          general: ['Ascenseur', 'Sécurité 24/7', 'Conciergerie'],
          kitchen: ['Cuisine équipée', 'Four', 'Lave-vaisselle'],
          entertainment: ['Smart TV', 'Système audio', 'WiFi haut débit'],
          bathroom: ['Baignoire', 'Double vasque', 'Sèche-serviettes'],
          outdoor: ['Grande terrasse', 'Mobilier extérieur'],
          cleaning: ['Service de ménage quotidien', 'Blanchisserie']
        },
        description: [
          'Appartement exceptionnel à Bahia Golf Beach avec vue imprenable !\n\n• Profitez d\'un cadre paisible à 2 minutes de la plage, avec accès aux services des hôtels (restaurants, spas, piscines).\n\n• À 5 min à pied du Club de Golf Bahia, proche de Bouznika et ses commerces. Idéalement situé à 30 min de Casablanca et Rabat via l\'autoroute.\n\n Un séjour exclusif, relaxant et tout confort vous attend au bord de l\'océan.',
          'Découvrez notre appartement élégant situé au centre-ville, idéal pour les familles, les couples ou les professionnels en déplacement. Profitez d\'un espace moderne avec :\nSalon avec une grande télévision et accès à Netflix pour des soirées détente.\nSalle à manger spacieuse et lumineuse, parfaite pour les repas en famille ou entre amis.\nChambre principale confortable avec literie de qualité et télévision.\nDeuxième chambre accueillante avec rangement ample.\nSalle de bain moderne équipée d\'un miroir LED et d\'une grande coiffeuse.\nCet appartement est parfaitement situé pour explorer la ville, avec restaurants, boutiques et attractions touristiques à proximité. Réservez dès maintenant pour un séjour mémorable !',
          'Bienvenue dans ce charmant appartement à Aïn Diab Casablanca, à deux pas de la plage et des lieux les plus emblématiques de la ville. Idéal pour un séjour entre détente, découvertes et confort absolu 🌅',
          'Bienvenue dans ce superbe appartement situé à Malaga Beach – El Mansouria, au sein d\'une résidence calme et sécurisée, à deux pas de la plage. Profitez d\'un cadre paisible et raffiné pour un séjour sous le signe de la détente, du confort et de la nature.',
          'Bienvenue dans cet appartement élégant avec suite parentale et vue sur jardin, niché au cœur du quartier recherché de 2 Mars à Casablanca.\nIci, confort moderne et tranquillité urbaine s\'allient pour offrir une expérience unique, que vous soyez en voyage d\'affaires, en couple ou entre amis.',
          'Joyau contemporain au cœur de la médina',
          'Bienvenue dans ce superbe appartement haut de gamme à Casa Finance City, au cœur du quartier d\'affaires le plus moderne de Casablanca. En étage élevé, ce lieu allie confort, design et vue dégagée pour un séjour élégant et connecté 🌇',
          'Demeure royale aux prestations exclusives'
        ][index]
      })),
      // 1 appartement avec 3 suites
      {
        id: 'appart-suite3',
        name: 'Le Grand Palais Atlantique',
        type: 'Appartement Suite Premium',
        location: 'Casablanca, Maroc',
        price: '1500 MAD/nuit',
        surface: 150,
        rooms: 5,
        bathrooms: 3,
        bedrooms: 3,
        maxOccupancy: 8,
        parking: true,
        furnished: true,
        floors: 2,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3',
        features: ['3 Suites', 'Piscine privée', 'Jardin', 'Personnel dédié'],
        amenities: {
          general: ['Système domotique', 'Générateur', 'Garage 3 voitures'],
          kitchen: ['Cuisine professionnelle', 'Cave à vin', 'Office'],
          entertainment: ['Salle de cinéma', 'Salle de jeux', 'Système audio Sonos'],
          bathroom: ['Jacuzzi', 'Hammam', 'Douche à effet pluie'],
          outdoor: ['Piscine chauffée', 'Pool house', 'Jardin tropical'],
          cleaning: ['Staff complet', 'Service de majordome']
        },
        description: 'Somptueuse résidence de trois suites avec vue panoramique sur l\'Atlantique, alliant luxe et raffinement.'
      }
    ],
    villas: [
      {
        id: 'villa-suite3',
        name: 'Le Palais des Mille et Une Nuits',
        type: 'Villa',
        location: 'Casablanca, Maroc',
        price: '2500 MAD/nuit',
        surface: 300,
        rooms: 6,
        bathrooms: 4,
        bedrooms: 3,
        maxOccupancy: 8,
        parking: true,
        furnished: true,
        floors: 2,
        image: 'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?ixlib=rb-4.0.3',
        features: ['3 Suites', 'Piscine privée', 'Jardin', 'Personnel dédié'],
        amenities: {
          general: ['Système domotique', 'Générateur', 'Garage 3 voitures'],
          kitchen: ['Cuisine professionnelle', 'Cave à vin', 'Office'],
          entertainment: ['Salle de cinéma', 'Salle de jeux', 'Système audio Sonos'],
          bathroom: ['Jacuzzi', 'Hammam', 'Douche à effet pluie'],
          outdoor: ['Piscine chauffée', 'Pool house', 'Jardin tropical'],
          cleaning: ['Staff complet', 'Service de majordome']
        },
        description: 'Villa légendaire aux trois suites somptueuses, incarnant le luxe des contes orientaux avec ses jardins paradisiaques et son service sur mesure.'
      }
    ]
  };

  const renderPropertyCard = (property) => (
    <motion.div
      key={property.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      className="group bg-white rounded-3xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl relative"
    >
      <PropertyGallery images={property.image} />
      
      {/* Favorite Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(property.id);
        }}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white transition-colors shadow-lg"
      >
        <FiHeart
          className={`w-5 h-5 transition-colors ${
            favorites.includes(property.id)
              ? 'text-red-500 fill-red-500'
              : 'text-gray-600 hover:text-red-500'
          }`}
        />
      </button>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
          {property.name}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{property.description}</p>

        {/* Key Features */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center text-gray-600">
            <FiHome className="w-4 h-4 text-emerald-500 mr-2" />
            {property.bedrooms} chambre{property.bedrooms > 1 ? 's' : ''}
          </div>
          <div className="flex items-center text-gray-600">
            <FiGrid className="w-4 h-4 text-emerald-500 mr-2" />
            {property.bathrooms} SDB
          </div>
          <div className="flex items-center text-gray-600">
            <FiMaximize className="w-4 h-4 text-emerald-500 mr-2" />
            {property.surface} m²
          </div>
          <div className="flex items-center text-gray-600">
            <FiUsers className="w-4 h-4 text-emerald-500 mr-2" />
            {property.maxOccupancy} pers.
          </div>
        </div>

        {/* Amenities Preview */}
        <div className="flex flex-wrap gap-2 mb-6">
          {Object.values(property.amenities)
            .flat()
            .slice(0, 3)
            .map((feature, index) => (
            <span
              key={index}
                className="px-3 py-1.5 rounded-full text-sm bg-emerald-50 text-emerald-700 flex items-center gap-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              {feature}
            </span>
          ))}
          {Object.values(property.amenities).flat().length > 3 && (
            <span className="px-3 py-1.5 rounded-full text-sm bg-emerald-50 text-emerald-700">
              +{Object.values(property.amenities).flat().length - 3}
            </span>
          )}
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-2xl font-bold text-emerald-600">{property.price}</div>
            <div className="text-sm text-gray-500">par nuit</div>
            </div>
          <div className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full font-medium">
              {property.type}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button 
            onClick={() => setSelectedProperty(property)}
            className="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
          >
            <span>Voir les détails</span>
            <motion.span
              initial={{ x: 0 }}
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >→</motion.span>
          </button>
          <button 
            onClick={() => setBookingProperty(property)}
            className="flex-1 px-6 py-3 bg-emerald-100 text-emerald-700 rounded-xl hover:bg-emerald-200 transition-colors flex items-center justify-center gap-2"
          >
            <span>Réserver</span>
            <FiCalendar className="w-5 h-5" />
          </button>
        </div>
    </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 right-0 h-1 bg-emerald-500/20 z-50"
        style={{ transform: `scaleX(${scrollProgress / 100})`, transformOrigin: 'left' }}
      />

      {/* Hero Section with Search Results Summary */}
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
            className="text-center"
          >
            {searchParams.get('destination') ? (
              <>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                  Hébergements à{' '}
                  <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 text-transparent bg-clip-text">
                    {searchParams.get('destination')}
            </span>
                </h1>
                <p className="text-xl text-emerald-100/80 max-w-3xl mx-auto mb-8">
                  {filteredProperties.length} hébergement(s) trouvé(s)
                  {searchParams.get('arrival') && searchParams.get('departure') && (
                    <> du {searchParams.get('arrival')} au {searchParams.get('departure')}</>
                  )}
                  {searchParams.get('travelers') && (
                    <> pour {searchParams.get('travelers')} voyageur(s)</>
                  )}
                </p>
              </>
            ) : (
              <>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                  Découvrez Nos{' '}
                  <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 text-transparent bg-clip-text">
                    Hébergements
                  </span>
            </h1>
                <p className="text-xl text-emerald-100/80 max-w-3xl mx-auto mb-12">
                  Explorez notre sélection d'hébergements premium à travers le Maroc
              </p>
              </>
            )}
          </motion.div>
            </div>
      </section>

      {/* Filter Tabs Section */}
      <section className="py-8 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {/* All Properties Tab */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('all')}
              className={`
                px-6 py-3 rounded-xl font-medium transition-all duration-300
                ${activeTab === 'all' 
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'}
              `}
            >
              <div className="flex items-center gap-2">
                <FiGrid className="w-5 h-5" />
                <span>Tous ({Object.values(properties).flat().length})</span>
              </div>
            </motion.button>
              
            {/* Studios Tab */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('studio')}
              className={`
                px-6 py-3 rounded-xl font-medium transition-all duration-300
                ${activeTab === 'studio' 
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'}
              `}
            >
              <div className="flex items-center gap-2">
                <FiHome className="w-5 h-5" />
                <span>Studios ({properties.studios.length})</span>
            </div>
            </motion.button>

            {/* Apartments Tab */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('appartement')}
              className={`
                px-6 py-3 rounded-xl font-medium transition-all duration-300
                ${activeTab === 'appartement' 
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'}
              `}
            >
              <div className="flex items-center gap-2">
                <FiHome className="w-5 h-5" />
                <span>Appartements ({properties.appartements.length})</span>
              </div>
            </motion.button>

            {/* Villas Tab */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('villa')}
              className={`
                px-6 py-3 rounded-xl font-medium transition-all duration-300
                ${activeTab === 'villa' 
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'}
              `}
            >
              <div className="flex items-center gap-2">
                <FiHome className="w-5 h-5" />
                <span>Villas ({properties.villas.length})</span>
              </div>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Filter Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-3xl p-6 max-w-lg w-full relative"
            >
              <button
                onClick={() => setShowFilters(false)}
                className="absolute right-4 top-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>

              <h3 className="text-2xl font-bold mb-6">Filtres</h3>

              <div className="space-y-6">
                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Prix (MAD)
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="number"
                      placeholder="Min"
                      className="flex-1 px-4 py-2 border rounded-lg"
                      value={filters.priceRange[0]}
                      onChange={(e) => setFilters({
                        ...filters,
                        priceRange: [parseInt(e.target.value), filters.priceRange[1]]
                      })}
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      className="flex-1 px-4 py-2 border rounded-lg"
                      value={filters.priceRange[1]}
                      onChange={(e) => setFilters({
                        ...filters,
                        priceRange: [filters.priceRange[0], parseInt(e.target.value)]
                      })}
                    />
                  </div>
                </div>

                {/* Rooms */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Nombre minimum de pièces
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 border rounded-lg"
                    value={filters.minRooms}
                    onChange={(e) => setFilters({
                      ...filters,
                      minRooms: parseInt(e.target.value)
                    })}
                  />
                </div>

                {/* Surface */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Surface minimum (m²)
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 border rounded-lg"
                    value={filters.minSurface}
                    onChange={(e) => setFilters({
                      ...filters,
                      minSurface: parseInt(e.target.value)
                    })}
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setShowFilters(false)}
                  className="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors"
                >
                  Appliquer
                </button>
                <button
                  onClick={() => {
                    setFilters({
                      priceRange: [0, 10000000],
                      minRooms: 0,
                      minSurface: 0,
                      features: []
                    });
                    setShowFilters(false);
                  }}
                  className="px-6 py-3 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Réinitialiser
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Properties Grid */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          {/* Results Summary */}
            {searchTerm && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12 p-4 rounded-xl bg-emerald-50/50 backdrop-blur-sm border border-emerald-100"
              >
                <div className="flex items-center justify-center gap-2">
                  <FiSearch className="w-5 h-5 text-emerald-600" />
                  <p className="text-emerald-800 text-lg">
                  {filteredProperties.length === 0 ? (
                      <span>Aucun résultat trouvé pour "<span className="font-semibold">{searchTerm}</span>"</span>
                    ) : (
                    <span>{filteredProperties.length} résultat(s) trouvé(s) pour "<span className="font-semibold">{searchTerm}</span>"</span>
                    )}
                  </p>
                </div>
              </motion.div>
            )}
            
          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(filteredProperties.length > 0 ? filteredProperties : Object.values(properties).flat())
              .map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  {renderPropertyCard(property)}
                </motion.div>
              ))}
          </div>
            
          {/* No Results Message */}
          {filteredProperties.length === 0 && searchTerm && (
              <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="mb-6">
                  <FiSearch className="w-16 h-16 text-emerald-300 mx-auto" />
                </div>
                <h3 className="text-2xl font-semibold text-emerald-900 mb-4">
                  Aucun hébergement trouvé
                </h3>
                <p className="text-emerald-600 max-w-md mx-auto">
                  Essayez de modifier vos critères de recherche ou consultez tous nos hébergements disponibles.
                </p>
              </motion.div>
            )}
        </div>
      </section>

      {/* Property Details Modal */}
      <AnimatePresence>
        {selectedProperty && (
          <PropertyDetailsModal 
            property={selectedProperty} 
            onClose={() => setSelectedProperty(null)}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            setBookingProperty={setBookingProperty}
          />
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <BookingModal
        property={bookingProperty}
        isOpen={bookingProperty !== null}
        onClose={() => setBookingProperty(null)}
      />
    </div>
  );
};

export default Properties; 