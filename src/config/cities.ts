export interface City {
  id: string;
  name: string; // Persian display name
  latitude: number;
  longitude: number;
}

// Major Iranian cities (lat/lon for Open-Meteo).
export const CITIES: City[] = [
  { id: 'tehran', name: 'تهران', latitude: 35.6892, longitude: 51.389 },
  { id: 'mashhad', name: 'مشهد', latitude: 36.2605, longitude: 59.6168 },
  { id: 'isfahan', name: 'اصفهان', latitude: 32.6546, longitude: 51.668 },
  { id: 'shiraz', name: 'شیراز', latitude: 29.5918, longitude: 52.5837 },
  { id: 'tabriz', name: 'تبریز', latitude: 38.0806, longitude: 46.2919 },
  { id: 'karaj', name: 'کرج', latitude: 35.8327, longitude: 50.9916 },
  { id: 'qom', name: 'قم', latitude: 34.6416, longitude: 50.8746 },
  { id: 'ahvaz', name: 'اهواز', latitude: 31.3183, longitude: 48.6706 },
  { id: 'kermanshah', name: 'کرمانشاه', latitude: 34.3142, longitude: 47.065 },
  { id: 'rasht', name: 'رشت', latitude: 37.2808, longitude: 49.5832 },
  { id: 'yazd', name: 'یزد', latitude: 31.8974, longitude: 54.3569 },
  { id: 'kish', name: 'کیش', latitude: 26.5578, longitude: 53.9807 },
];

export const DEFAULT_CITY_ID = 'tehran';

export function getCity(cityId: string): City {
  return CITIES.find((c) => c.id === cityId) ?? CITIES[0];
}
