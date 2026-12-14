import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { calculateDynamicPrice, formatINR } from '../../utils/pricingEngine';
import { Navigation, MapPin } from 'lucide-react';

function getCategoryEmoji(category = '') {
  if (category.includes('Bakery') || category.includes('Bread') || category.includes('Pastries')) return '🥐';
  if (category.includes('Groceries')) return '📦';
  if (category.includes('Healthy')) return '🥗';
  return '🥪';
}

export default function CampusMapView() {
  const { currentCampus, campusBags, simulatedTime, setSelectedBagForOrder } = useApp();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const [mapReady, setMapReady] = useState(typeof window !== 'undefined' && Boolean(window.L));

  useEffect(() => {
    if (!window.L || !mapContainerRef.current) {
      setMapReady(false);
      return;
    }
    setMapReady(true);

    if (!mapInstanceRef.current) {
      const map = window.L.map(mapContainerRef.current, {
        zoomControl: true,
        attributionControl: false
      }).setView(currentCampus.coordinates, 15);

      window.L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd'
      }).addTo(map);

      mapInstanceRef.current = map;
    } else {
      mapInstanceRef.current.flyTo(currentCampus.coordinates, 15, { duration: 1.0 });
    }

    const map = mapInstanceRef.current;

    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    const campusCenterIcon = window.L.divIcon({
      className: 'custom-campus-icon',
      html: `
        <div style="background:#16a34a; color:#fff; padding:6px 10px; border-radius:12px; font-weight:bold; font-size:11px; box-shadow:0 4px 12px rgba(22,163,74,0.5); border:2px solid #fff; white-space:nowrap; display:flex; align-items:center; gap:4px;">
          <span>🏛️</span>
          <span>${currentCampus.name.split(',')[0]}</span>
        </div>
      `,
      iconSize: [140, 32],
      iconAnchor: [70, 16]
    });

    const campusMarker = window.L.marker(currentCampus.coordinates, { icon: campusCenterIcon })
      .addTo(map)
      .bindPopup(`<b>${currentCampus.name}</b><br><small>${currentCampus.landmark}</small>`);
    markersRef.current.push(campusMarker);

    campusBags.forEach(bag => {
      const priceDetails = calculateDynamicPrice(bag, simulatedTime);
      const isSoldOut = bag.quantityAvailable <= 0;

      const storeIcon = window.L.divIcon({
        className: 'custom-store-marker',
        html: `
          <div style="background:${isSoldOut ? '#475569' : '#0f172a'}; color:${isSoldOut ? '#94a3b8' : '#22c55e'}; border:2px solid ${isSoldOut ? '#64748b' : '#22c55e'}; padding:4px 8px; border-radius:10px; font-weight:800; font-size:11px; box-shadow:0 6px 14px rgba(0,0,0,0.4); display:flex; align-items:center; gap:4px; cursor:pointer;">
            <span>${getCategoryEmoji(bag.category)}</span>
            <span>${formatINR(priceDetails.currentPrice)}</span>
          </div>
        `,
        iconSize: [88, 30],
        iconAnchor: [44, 15]
      });

      const storeMarker = window.L.marker(bag.coordinates, { icon: storeIcon }).addTo(map);

      const popupHtml = document.createElement('div');
      popupHtml.style.minWidth = '210px';
      popupHtml.style.maxWidth = '250px';
      popupHtml.innerHTML = `
        <div style="font-family: inherit; color:#0f172a;">
          <div style="font-size:10px; font-weight:700; color:#16a34a; text-transform:uppercase;">${bag.merchantType}</div>
          <div style="font-size:13px; font-weight:800; color:#0f172a; margin-top:2px;">${bag.merchantName}</div>
          <div style="font-size:11px; color:#64748b; margin-top:2px;">${bag.distance} away</div>

          <div style="background:#f1f5f9; padding:8px; border-radius:8px; margin-top:8px;">
            <div style="font-size:12px; font-weight:700; color:#0f172a;">${bag.title}</div>
            <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:4px;">
              <span style="font-size:16px; font-weight:800; color:#16a34a;">${formatINR(priceDetails.currentPrice)}</span>
              <span style="font-size:11px; text-decoration:line-through; color:#94a3b8;">${formatINR(bag.originalPrice)}</span>
              <span style="font-size:11px; font-weight:700; color:#dc2626;">${priceDetails.discountPercent}% OFF</span>
            </div>
            <div style="font-size:10px; color:#475569; margin-top:4px;">
              📦 ${bag.quantityAvailable > 0 ? `${bag.quantityAvailable} left` : 'Sold out'} • ${bag.pickupWindow}
            </div>
          </div>

          <button id="map-reserve-btn-${bag.id}" style="width:100%; margin-top:8px; background:#16a34a; color:#fff; border:none; padding:8px 10px; border-radius:8px; font-size:11px; font-weight:700; cursor:pointer;">
            ${bag.quantityAvailable > 0 ? 'Select & Reserve' : 'Sold Out'}
          </button>
        </div>
      `;

      storeMarker.bindPopup(popupHtml);
      storeMarker.on('popupopen', () => {
        const btn = document.getElementById(`map-reserve-btn-${bag.id}`);
        if (btn && bag.quantityAvailable > 0) {
          btn.onclick = () => setSelectedBagForOrder(bag);
        }
      });

      markersRef.current.push(storeMarker);
    });
  }, [currentCampus, campusBags, simulatedTime]);

  return (
    <div className="space-y-3">
      <div className="relative w-full h-[380px] sm:h-[520px] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950">
        {mapReady ? (
          <div ref={mapContainerRef} className="w-full h-full z-10" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-400">
            <MapPin className="w-10 h-10 text-emerald-400 mb-2" />
            <p className="text-sm font-bold text-white">Interactive Map Unavailable Offline</p>
            <p className="text-xs text-slate-400 mt-1 max-w-sm">
              Connect to the internet to load street map tiles, or select any nearby store below.
            </p>
          </div>
        )}

        {/* Floating Info Overlay */}
        <div className="absolute top-3 left-14 right-3 sm:right-auto sm:left-4 z-20 bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-800 shadow-lg text-xs max-w-xs">
          <div className="font-bold text-white flex items-center gap-1.5 truncate">
            <Navigation className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">{currentCampus.name}</span>
          </div>
          <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">
            {campusBags.length} stores within walking distance
          </div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-3 right-3 z-20 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-[10px] text-slate-300 flex items-center gap-3">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Surplus Ready</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
            <span>Sold Out</span>
          </div>
        </div>
      </div>

      {/* Quick Store Distance Strip under map — great for mobile thumb selection */}
      <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
        {campusBags.map(bag => {
          const priceDetails = calculateDynamicPrice(bag, simulatedTime);
          const isSoldOut = bag.quantityAvailable <= 0;
          return (
            <button
              key={bag.id}
              onClick={() => !isSoldOut && setSelectedBagForOrder(bag)}
              disabled={isSoldOut}
              className="shrink-0 w-64 p-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 text-left transition-all flex items-center justify-between gap-2.5 disabled:opacity-50"
            >
              <div className="min-w-0">
                <div className="text-[10px] text-emerald-400 font-bold truncate">{bag.distance} • {bag.category}</div>
                <div className="text-xs font-bold text-white truncate mt-0.5">{bag.title}</div>
                <div className="text-[10px] text-slate-400 truncate">{bag.merchantName}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-sm font-mono font-black text-emerald-400">{formatINR(priceDetails.currentPrice)}</div>
                <div className="text-[9px] text-amber-400 font-bold">{priceDetails.discountPercent}% OFF</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
