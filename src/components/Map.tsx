import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Location } from '../data/locations';

// Fix for default marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapProps {
  selectedLocations: Location[];
}

const MapUpdater = ({ locations }: { locations: Location[] }) => {
  const map = useMap();

  useEffect(() => {
    if (locations.length > 0) {
      const bounds = L.latLngBounds(locations.map(loc => [loc.lat, loc.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [locations, map]);

  return null;
};

const Map = ({ selectedLocations }: MapProps) => {
  const center: [number, number] = [-3.3731, 36.6944]; // Default to Arusha

  return (
    <div className="h-[400px] w-full rounded-xl overflow-hidden shadow-sm border border-stone-200 z-0 relative">
      <MapContainer center={center} zoom={6} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {selectedLocations.map((loc) => (
          <Marker key={loc.id} position={[loc.lat, loc.lng]}>
            <Popup>{loc.name}</Popup>
          </Marker>
        ))}

        {selectedLocations.length > 1 && (
          <Polyline 
            positions={selectedLocations.map(loc => [loc.lat, loc.lng])}
            pathOptions={{ color: '#ea580c', weight: 4, opacity: 0.7, dashArray: '10, 10' }}
          />
        )}

        <MapUpdater locations={selectedLocations} />
      </MapContainer>
    </div>
  );
};

export default Map;