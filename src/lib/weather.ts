import { toFarsiDigits } from './jalali';

// Open-Meteo: free, no API key, good Iran coverage.
const OPEN_METEO = 'https://api.open-meteo.com/v1/forecast';

export interface CityCoords {
  name: string;
  latitude: number;
  longitude: number;
}

export const TEHRAN: CityCoords = {
  name: 'تهران',
  latitude: 35.6892,
  longitude: 51.389,
};

export interface Weather {
  temperature: string; // e.g. "۳۱°"
  condition: string; // Persian description
  city: string;
  code: number; // WMO weather code (for icon selection)
}

// WMO weather-code -> Persian description.
function describeWeather(code: number): string {
  if (code === 0) return 'آفتابی';
  if (code <= 2) return 'کمی ابری';
  if (code === 3) return 'ابری';
  if (code <= 48) return 'مه‌آلود';
  if (code <= 67) return 'بارانی';
  if (code <= 77) return 'برفی';
  if (code <= 82) return 'رگبار';
  if (code <= 99) return 'رعد و برق';
  return '—';
}

export async function fetchWeather(city: CityCoords = TEHRAN): Promise<Weather> {
  const url =
    `${OPEN_METEO}?latitude=${city.latitude}&longitude=${city.longitude}` +
    `&current=temperature_2m,weather_code&timezone=Asia%2FTehran`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`weather http ${res.status}`);
  const data = await res.json();

  const temp = Math.round(data?.current?.temperature_2m ?? 0);
  const code = data?.current?.weather_code ?? -1;

  return {
    temperature: `${toFarsiDigits(temp)}°`,
    condition: describeWeather(code),
    city: city.name,
    code,
  };
}
