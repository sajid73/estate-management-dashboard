import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { RentedAsset } from '../types';
import { RotateCcw, Info, Map as MapIcon } from 'lucide-react';

interface EstateMapProps {
  assets: RentedAsset[];
  selectedAsset: RentedAsset | null;
  onResetMap: () => void;
  onMarkerClick: (asset: RentedAsset) => void;
}

const DEFAULT_CENTER: [number, number] = [22.325, 91.808];
const DEFAULT_ZOOM = 12;

export const EstateMap: React.FC<EstateMapProps> = ({
  assets,
  selectedAsset,
  onResetMap,
  onMarkerClick,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markersMapRef = useRef<Map<string, L.Marker>>(new Map());

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    const markersLayer = L.layerGroup().addTo(map);
    markersLayerRef.current = markersLayer;
    mapInstanceRef.current = map;

    setTimeout(() => {
      map.invalidateSize();
    }, 150);

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    if (mapContainerRef.current) {
      resizeObserver.observe(mapContainerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Markers when assets change
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    markersMapRef.current.clear();

    assets.forEach((asset) => {
      const isSelected = selectedAsset?.id === asset.id;
      const isLeased = asset.assetType === 'Leased';

      // Pin Color: Leased uses Teal (#0d9488), Rented uses Blue/Navy or Orange
      const pinBg = isSelected
        ? '#2563eb'
        : isLeased
        ? '#0d9488'
        : '#ea580c';

      const markerHtml = `
        <div style="
          width: ${isSelected ? '34px' : '26px'};
          height: ${isSelected ? '34px' : '26px'};
          background-color: ${pinBg};
          border: 2.5px solid #ffffff;
          border-radius: 50%;
          box-shadow: 0 4px 10px rgba(0,0,0,0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          ${isSelected ? 'transform: scale(1.15); outline: 3px solid #60a5fa;' : ''}
        ">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
      `;

      const customIcon = L.divIcon({
        html: markerHtml,
        className: 'custom-estate-marker',
        iconSize: isSelected ? [34, 34] : [26, 26],
        iconAnchor: isSelected ? [17, 17] : [13, 13],
      });

      const marker = L.marker([asset.latitude, asset.longitude], { icon: customIcon });

      // Popup Content matching required fields:
      // Client Name, Land Amount, Category, Mouza, Agreement Date, Renewable Date
      const popupContent = `
        <div style="font-family: system-ui, -apple-system, sans-serif; min-width: 200px; padding: 2px;">
          <div style="font-weight: 700; font-size: 13px; color: #0f172a; margin-bottom: 3px;">
            ${asset.clientName}
          </div>
          <div style="display: flex; gap: 4px; margin-bottom: 6px;">
            <span style="font-size: 10px; font-weight: 700; color: #ffffff; background: ${isLeased ? '#0d9488' : '#ea580c'}; padding: 1px 6px; border-radius: 4px;">
              ${asset.assetType}
            </span>
            <span style="font-size: 10px; font-weight: 600; color: #0f172a; background: #e2e8f0; padding: 1px 6px; border-radius: 4px;">
              ${asset.category}
            </span>
          </div>
          <div style="font-size: 11px; color: #334155; line-height: 1.6; border-top: 1px solid #e2e8f0; padding-top: 5px;">
            <div><strong>Land Amount:</strong> ${asset.landAmount}</div>
            <div><strong>Mouza:</strong> ${asset.mouza}</div>
            <div><strong>Agreement Date:</strong> ${asset.agreementDate}</div>
            <div><strong>Renewable Date:</strong> ${asset.renewableDate}</div>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent, {
        offset: [0, -10],
        closeButton: true,
      });

      marker.on('click', () => {
        onMarkerClick(asset);
      });

      marker.addTo(layer);
      markersMapRef.current.set(asset.id, marker);
    });
  }, [assets, selectedAsset, onMarkerClick]);

  // Zoom to and open popup on selected asset
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedAsset) return;

    map.flyTo([selectedAsset.latitude, selectedAsset.longitude], 15, {
      duration: 0.8,
    });

    const marker = markersMapRef.current.get(selectedAsset.id);
    if (marker) {
      setTimeout(() => {
        marker.openPopup();
      }, 400);
    }
  }, [selectedAsset]);

  const handleReset = () => {
    const map = mapInstanceRef.current;
    if (map) {
      map.closePopup();
      map.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, { duration: 0.8 });
    }
    onResetMap();
  };

  return (
    <div className="flex flex-col h-full bg-slate-100 rounded-lg border border-slate-200 overflow-hidden relative shadow-2xs">
      {/* Map Header */}
      <div className="bg-white px-3 py-2 border-b border-slate-200 flex items-center justify-between text-xs z-10">
        <div className="flex items-center gap-1.5 font-bold text-slate-800">
          <MapIcon className="w-3.5 h-3.5 text-blue-600" />
          <span>Chittagong Spatial Map ({assets.length} pins)</span>
        </div>

        <button
          id="btn-reset-map"
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition-colors shadow-2xs cursor-pointer"
          title="Reset map view to default Chittagong overview"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
          <span>Reset Map</span>
        </button>
      </div>

      {/* Map Canvas */}
      <div
        id="chittagong-leaflet-map"
        ref={mapContainerRef}
        className="flex-1 w-full min-h-[350px] z-0"
        style={{ height: '100%' }}
      />

      {/* Demo Disclaimer notice */}
      <div className="bg-white/95 backdrop-blur-xs px-3 py-1.5 border-t border-slate-200 text-[10px] text-slate-500 flex items-center gap-1.5 z-10">
        <Info className="w-3 h-3 text-slate-400 shrink-0" />
        <span className="truncate">
          Fictional/demo coordinates around Chittagong port zone for simulation.
        </span>
      </div>
    </div>
  );
};
