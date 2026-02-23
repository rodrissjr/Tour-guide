export interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

export const locations: Location[] = [
  { id: 'arusha', name: 'Arusha', lat: -3.3731, lng: 36.6944 },
  { id: 'tarangire', name: 'Tarangire National Park', lat: -3.8417, lng: 36.0103 },
  { id: 'manyara', name: 'Lake Manyara National Park', lat: -3.5764, lng: 35.8206 },
  { id: 'ngorongoro', name: 'Ngorongoro Crater', lat: -3.2444, lng: 35.5667 },
  { id: 'serengeti', name: 'Serengeti National Park', lat: -2.3333, lng: 34.8333 },
  { id: 'kilimanjaro', name: 'Mount Kilimanjaro', lat: -3.0674, lng: 37.3556 },
  { id: 'zanzibar', name: 'Zanzibar', lat: -6.1659, lng: 39.2026 },
  { id: 'dar', name: 'Dar es Salaam', lat: -6.7924, lng: 39.2083 },
];
