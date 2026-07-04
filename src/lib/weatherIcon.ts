// Weather visuals per WMO code group: a crisp inline SVG icon + an accent color
// used to tint the widget. Icons are hand-built so they render identically in the
// native RemoteViews (no external assets).

export interface WeatherVisual {
  svg: string;
  accent: `#${string}`; // used for the weekday / highlights
}

const sun = (c = '#FDB813') => `
<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="24" r="9" fill="${c}"/>
  <g stroke="${c}" stroke-width="2.4" stroke-linecap="round">
    <line x1="24" y1="4" x2="24" y2="10"/>
    <line x1="24" y1="38" x2="24" y2="44"/>
    <line x1="4" y1="24" x2="10" y2="24"/>
    <line x1="38" y1="24" x2="44" y2="24"/>
    <line x1="10" y1="10" x2="14" y2="14"/>
    <line x1="34" y1="34" x2="38" y2="38"/>
    <line x1="38" y1="10" x2="34" y2="14"/>
    <line x1="14" y1="34" x2="10" y2="38"/>
  </g>
</svg>`;

const cloud = (fill = '#CBD5E1') => `
<path d="M15 38 C9 38 5 34 5 29 C5 24 9 20 14 20 C15 14 20 10 26 10 C33 10 38 15 39 21 C43 22 46 25 46 30 C46 34 42 38 37 38 Z" fill="${fill}"/>`;

const partlyCloudy = () => `
<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <circle cx="17" cy="17" r="7" fill="#FDB813"/>
  <g stroke="#FDB813" stroke-width="2" stroke-linecap="round">
    <line x1="17" y1="4" x2="17" y2="8"/>
    <line x1="4" y1="17" x2="8" y2="17"/>
    <line x1="8" y1="8" x2="11" y2="11"/>
  </g>
  ${cloud('#E2E8F0')}
</svg>`;

const cloudy = () => `
<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${cloud('#CBD5E1')}</svg>`;

const rainy = () => `
<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${cloud('#94A3B8')}
  <g stroke="#38BDF8" stroke-width="2.6" stroke-linecap="round">
    <line x1="17" y1="40" x2="15" y2="45"/>
    <line x1="26" y1="40" x2="24" y2="45"/>
    <line x1="35" y1="40" x2="33" y2="45"/>
  </g>
</svg>`;

const snowy = () => `
<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${cloud('#94A3B8')}
  <g fill="#E0F2FE">
    <circle cx="17" cy="42" r="2"/>
    <circle cx="26" cy="43" r="2"/>
    <circle cx="35" cy="42" r="2"/>
  </g>
</svg>`;

const thunder = () => `
<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${cloud('#94A3B8')}
  <path d="M25 38 L20 46 L25 46 L22 52 L32 42 L27 42 L30 38 Z" fill="#FDB813"/>
</svg>`;

const foggy = () => `
<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${cloud('#B6C2D2')}
  <g stroke="#CBD5E1" stroke-width="2.4" stroke-linecap="round">
    <line x1="10" y1="42" x2="30" y2="42"/>
    <line x1="16" y1="46" x2="38" y2="46"/>
  </g>
</svg>`;

export function getWeatherVisual(code: number): WeatherVisual {
  if (code === 0) return { svg: sun(), accent: '#FDB813' };
  if (code <= 2) return { svg: partlyCloudy(), accent: '#FCD34D' };
  if (code === 3) return { svg: cloudy(), accent: '#94A3B8' };
  if (code <= 48) return { svg: foggy(), accent: '#B6C2D2' };
  if (code <= 67) return { svg: rainy(), accent: '#38BDF8' };
  if (code <= 77) return { svg: snowy(), accent: '#BAE6FD' };
  if (code <= 82) return { svg: rainy(), accent: '#38BDF8' };
  if (code <= 99) return { svg: thunder(), accent: '#FBBF24' };
  return { svg: cloudy(), accent: '#94A3B8' };
}
