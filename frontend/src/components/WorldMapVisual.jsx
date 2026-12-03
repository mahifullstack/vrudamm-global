export default function WorldMapVisual() {
  const hubs = [
    { x: 520, y: 175, label: 'Origin Sourcing' },
    { x: 375, y: 120, label: 'Europe' },
    { x: 445, y: 168, label: 'Middle East' },
    { x: 185, y: 130, label: 'North America' },
    { x: 635, y: 175, label: 'Asia-Pacific' },
  ];

  return (
    <div className="map-card">
      <svg
        viewBox="0 0 800 360"
        className="world-map-svg"
        role="img"
        aria-label="Global trade network illustration"
      >
        <rect width="800" height="360" fill="#F8F6EF" rx="8" />
        {/* Subtle Stylized Continent Silhouettes */}
        <g fill="#E2DDD0" stroke="#C5A46D" strokeOpacity="0.35" strokeWidth="1">
          {/* North America */}
          <path d="M90,70 L215,55 L255,110 L210,165 L155,180 L110,140 Z" />
          {/* South America */}
          <path d="M200,195 L255,205 L270,265 L230,320 L195,275 Z" />
          {/* Europe */}
          <path d="M350,65 L435,55 L455,105 L400,125 L355,110 Z" />
          {/* Africa */}
          <path d="M355,140 L435,135 L465,205 L430,285 L380,260 L345,190 Z" />
          {/* Middle East & Asia */}
          <path d="M445,115 L525,85 L655,75 L700,135 L640,195 L545,205 L470,175 Z" />
          {/* Australia */}
          <path d="M620,235 L695,235 L710,285 L645,295 Z" />
        </g>

        {/* Trade arcs from Origin */}
        <g fill="none" stroke="#173D32" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.6">
          <path d="M520,175 Q445,115 375,120" />
          <path d="M520,175 Q485,155 445,168" />
          <path d="M520,175 Q350,75 185,130" />
          <path d="M520,175 Q580,150 635,175" />
        </g>

        {/* Trade Hubs */}
        {hubs.map((hub) => (
          <g key={hub.label}>
            <circle cx={hub.x} cy={hub.y} r="10" fill="#C5A46D" fillOpacity="0.25" className="map-pulse" />
            <circle cx={hub.x} cy={hub.y} r="4.5" fill="#173D32" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
        ))}
      </svg>
    </div>
  );
}

