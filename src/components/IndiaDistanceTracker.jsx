import { useState } from 'react';
import { createRouteHash } from '../utils/routes';

const cities = [
  { id: 'delhi', name: 'Delhi', latitude: 28.6139, longitude: 77.209, x: 137, y: 86, labelX: 142, labelY: 82 },
  { id: 'jaipur', name: 'Jaipur', latitude: 26.9124, longitude: 75.7873, x: 119, y: 103, labelX: 92, labelY: 105 },
  { id: 'agra', name: 'Agra', latitude: 27.1767, longitude: 78.0081, x: 142, y: 100, labelX: 146, labelY: 108 },
  { id: 'varanasi', name: 'Varanasi', latitude: 25.3176, longitude: 82.9739, x: 176, y: 116, labelX: 181, labelY: 114 },
  { id: 'mumbai', name: 'Mumbai', latitude: 19.076, longitude: 72.8777, x: 100, y: 175, labelX: 76, labelY: 173 },
  { id: 'goa', name: 'Goa', latitude: 15.2993, longitude: 74.124, x: 109, y: 211, labelX: 114, labelY: 216 },
  { id: 'kochi', name: 'Kochi', latitude: 9.9312, longitude: 76.2673, x: 124, y: 258, labelX: 129, labelY: 261 },
];

const indiaOutline = 'M 126 20 L 137 26 L 148 25 L 160 31 L 171 36 L 184 40 L 196 45 L 208 51 L 221 55 L 235 54 L 249 58 L 259 63 L 273 64 L 286 70 L 300 75 L 306 82 L 302 89 L 288 90 L 278 96 L 263 94 L 250 89 L 239 91 L 228 98 L 220 107 L 211 115 L 207 128 L 202 142 L 197 155 L 190 169 L 183 182 L 178 198 L 170 214 L 164 229 L 157 244 L 151 260 L 143 277 L 136 291 L 130 282 L 125 268 L 119 253 L 112 238 L 106 223 L 99 209 L 92 196 L 86 181 L 80 168 L 76 154 L 70 142 L 68 128 L 72 115 L 70 103 L 74 92 L 80 83 L 89 76 L 96 68 L 106 62 L 114 54 L 120 44 L 126 35 Z';

function getDistanceKm(from, to) {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const latitudeDifference = radians(to.latitude - from.latitude);
  const longitudeDifference = radians(to.longitude - from.longitude);
  const haversine =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(radians(from.latitude)) *
      Math.cos(radians(to.latitude)) *
      Math.sin(longitudeDifference / 2) ** 2;

  return Math.round(6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine)));
}

function IndiaDistanceTracker() {
  const [fromId, setFromId] = useState('delhi');
  const [toId, setToId] = useState('varanasi');
  const from = cities.find((city) => city.id === fromId);
  const to = cities.find((city) => city.id === toId);
  const distance = getDistanceKm(from, to);
  const formattedDistance = new Intl.NumberFormat('en-IN').format(distance);

  return (
    <section className="distance-tracker-card" aria-labelledby="india-distance-title">
      <div className="rail-heading">
        <div><p className="eyebrow">YOUR INDIA ITINERARY</p><h2 id="india-distance-title">India’s map</h2></div>
        <span className="trip-sparkle" aria-hidden="true">✳</span>
      </div>
      <svg
        className="india-distance-map"
        viewBox="0 0 320 310"
        role="img"
        aria-label={`Map of India showing the route from ${from.name} to ${to.name}`}
      >
        <title>India map and selected city route</title>
        <path className="india-map-land" d={indiaOutline} />
        <text className="india-map-label" x="170" y="185">INDIA</text>
        <path className="india-map-route" d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`} />
        {cities.map((city) => {
          const isSelected = city.id === fromId || city.id === toId;
          return (
            <g key={city.id} className={isSelected ? 'india-map-city is-selected' : 'india-map-city'}>
              <circle cx={city.x} cy={city.y} r={isSelected ? 4.5 : 3} />
              <text x={city.labelX} y={city.labelY}>{city.name}</text>
            </g>
          );
        })}
      </svg>
      <div className="distance-city-selects">
        <label>
          <span>From</span>
          <select aria-label="Starting city" value={fromId} onChange={(event) => setFromId(event.target.value)}>
            {cities.map((city) => <option value={city.id} key={city.id}>{city.name}</option>)}
          </select>
        </label>
        <label>
          <span>To</span>
          <select aria-label="Destination city" value={toId} onChange={(event) => setToId(event.target.value)}>
            {cities.map((city) => <option value={city.id} key={city.id}>{city.name}</option>)}
          </select>
        </label>
      </div>
      <div className="distance-result" aria-live="polite">
        <span>Straight-line distance</span>
        <strong>{formattedDistance} km</strong>
      </div>
      <p className="distance-note">Approximate direct distance; actual road and rail routes vary.</p>
      <a className="rail-link" href={createRouteHash('travel', 'destinations')}>Explore destinations <span aria-hidden="true">↗</span></a>
    </section>
  );
}

export default IndiaDistanceTracker;
