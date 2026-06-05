import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Use locally-bundled icons so the CSP img-src stays on 'self'
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/images/leaflet/marker-icon-2x.png',
  iconUrl:       '/images/leaflet/marker-icon.png',
  shadowUrl:     '/images/leaflet/marker-shadow.png',
});

const PropertyMap = ({ properties }) => {
  // Calculate center of the map based on properties or default to Morocco's center
  const center = properties.length > 0
    ? [
        properties.reduce((sum, prop) => sum + prop.location.lat, 0) / properties.length,
        properties.reduce((sum, prop) => sum + prop.location.lng, 0) / properties.length,
      ]
    : [31.7917, -7.0926]; // Morocco's center coordinates

  return (
    <MapContainer
      center={center}
      zoom={6}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {properties.map((property) => (
        <Marker
          key={property.id}
          position={[property.location.lat, property.location.lng]}
        >
          <Popup>
            <div className="p-2">
              <img
                src={property.image}
                loading="lazy"
                decoding="async"
                alt={property.title}
                className="w-full h-32 object-cover rounded-lg mb-2"
              />
              <h3 className="font-semibold">{property.title}</h3>
              <p className="text-orange-500 font-bold">{property.price} MAD / nuit</p>
              <div className="text-sm text-gray-600">
                {property.beds} lits • {property.baths} sdb
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default PropertyMap; 