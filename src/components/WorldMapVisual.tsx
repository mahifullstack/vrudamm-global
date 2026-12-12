'use client';

import { useState } from 'react';

interface ExportHub {
  id: string;
  region: string;
  ports: string;
  top: string;
  left: string;
  isOrigin?: boolean;
}

const EXPORT_HUBS: ExportHub[] = [
  {
    id: 'india',
    region: 'Gujarat, India (Origin)',
    ports: 'Mundra · Pipavav · Nhava Sheva',
    top: '48%',
    left: '65%',
    isOrigin: true,
  },
  {
    id: 'usa',
    region: 'North America',
    ports: 'New York · Houston · Los Angeles',
    top: '39%',
    left: '27%',
  },
  {
    id: 'europe',
    region: 'Europe & UK',
    ports: 'Rotterdam · Hamburg · Felixstowe',
    top: '30%',
    left: '51%',
  },
  {
    id: 'mena',
    region: 'Middle East',
    ports: 'Jebel Ali · Dammam · Jeddah',
    top: '46%',
    left: '58%',
  },
  {
    id: 'apac',
    region: 'Southeast Asia',
    ports: 'Singapore · Port Klang · Bangkok',
    top: '55%',
    left: '73%',
  },
  {
    id: 'aus',
    region: 'Australia & Oceania',
    ports: 'Sydney · Melbourne · Brisbane',
    top: '75%',
    left: '82%',
  },
];

export default function WorldMapVisual() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div
      style={{
        background: '#133128',
        border: '1px solid rgba(197, 164, 109, 0.35)',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 16px 36px rgba(15, 43, 35, 0.16)',
        position: 'relative',
      }}
    >
      <img
        src="/images/global-export-map.jpg"
        alt="Vrudamm Global interactive export trade map"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          objectFit: 'cover',
        }}
      />

      {EXPORT_HUBS.map((hub) => {
        const isActive = hub.id === hoveredId;
        return (
          <div
            key={hub.id}
            style={{
              position: 'absolute',
              top: hub.top,
              left: hub.left,
              transform: 'translate(-50%, -50%)',
              zIndex: isActive ? 10 : 2,
            }}
            onMouseEnter={() => setHoveredId(hub.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <button
              type="button"
              onClick={() => setHoveredId(isActive ? null : hub.id)}
              aria-label={hub.region}
              style={{
                width: isActive ? 20 : 15,
                height: isActive ? 20 : 15,
                borderRadius: '50%',
                border: '2px solid #FFFFFF',
                background: hub.isOrigin || isActive ? '#C5A46D' : 'rgba(197, 164, 109, 0.85)',
                boxShadow: isActive
                  ? '0 0 0 6px rgba(197, 164, 109, 0.35), 0 4px 12px rgba(0,0,0,0.4)'
                  : '0 0 0 3px rgba(197, 164, 109, 0.22)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                padding: 0,
                display: 'block',
              }}
            />
            {isActive && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 'calc(100% + 10px)',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'rgba(10, 26, 21, 0.94)',
                  border: '1px solid rgba(197, 164, 109, 0.45)',
                  borderRadius: 8,
                  padding: '7px 11px',
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                }}
              >
                <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#F0D79E' }}>
                  {hub.region}
                </div>
                <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.8)' }}>
                  {hub.ports}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
