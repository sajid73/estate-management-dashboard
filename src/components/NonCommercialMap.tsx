import React, { useEffect, useRef, useState, useCallback } from 'react';
import L from 'leaflet';
import { NonCommercialAsset } from '../types';
import { RotateCcw, Info, Map as MapIcon, TableProperties } from 'lucide-react';

interface NonCommercialMapProps {
  assets: NonCommercialAsset[];
  selectedAsset: NonCommercialAsset | null;
  onResetMap: () => void;
  onMarkerClick: (asset: NonCommercialAsset) => void;
  isVisible?: boolean;
  onSwitchToTable?: () => void;
}

const DEFAULT_CENTER: [number, number] = [22.325, 91.808];
const DEFAULT_ZOOM = 12;

const isValidLatLng = (lat: unknown, lng: unknown): boolean => {
  return (
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    !isNaN(lat) &&
    !isNaN(lng) &&
    isFinite(lat) &&
    isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
};

export const NonCommercialMap: React.FC<NonCommercialMapProps> = ({
  assets,
  selectedAsset,
  onResetMap,
  onMarkerClick,
  isVisible = true,
  onSwitchToTable,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markersMapRef = useRef<Map<string, L.Marker>>(new Map());
  const [isMapInitialized, setIsMapInitialized] = useState(false);

  // Initialize Map safely
  const initMapIfReady = useCallback(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) {
      try {
        mapInstanceRef.current.invalidateSize();
      } catch (err) {
        console.warn('Map invalidateSize warning:', err);
      }
      return;
    }

    const rect = mapContainerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    try {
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
      setIsMapInitialized(true);

      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      }, 100);
    } catch (err) {
      console.error('Error initializing Leaflet map for non-commercial:', err);
    }
  }, []);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    initMapIfReady();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          if (entry.contentRect.width > 0 && entry.contentRect.height > 0) {
            initMapIfReady();
            if (mapInstanceRef.current) {
              try {
                mapInstanceRef.current.invalidateSize();
              } catch (e) {
                console.warn(e);
              }
            }
          }
        }
      });
      resizeObserver.observe(container);
    }

    return () => {
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [initMapIfReady]);

  // Re-invalidate size when isVisible changes
  useEffect(() => {
    if (isVisible && mapInstanceRef.current) {
      setTimeout(() => {
        if (mapInstanceRef.current) {
          try {
            mapInstanceRef.current.invalidateSize();
          } catch (e) {
            console.warn(e);
          }
        }
      }, 100);
    }
  }, [isVisible]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch (err) {
          console.warn('Map removal warning:', err);
        }
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const getMarkerColor = (category: string) => {
    switch (category) {
      case 'CPA-Occupied Land':
        return '#2563eb';
      case 'Govt. / Organizational Land':
        return '#059669';
      case 'Occupied Land':
        return '#e11d48';
      case 'Infrastructure & Waterways':
        return '#0891b2';
      case 'Unusable Land':
        return '#64748b';
      default:
        return '#162744';
    }
  };

  // Render markers
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current || !isMapInitialized) return;

    const layer = markersLayerRef.current;
    layer.clearLayers();
    markersMapRef.current.clear();

    assets.forEach((asset) => {
      const lat = Number(asset.latitude);
      const lng = Number(asset.longitude);
      if (!isValidLatLng(lat, lng)) return;

      const isSelected = selectedAsset?.id === asset.id;
      const color = getMarkerColor(asset.category);

      const markerHtml = `
        <div style="
          background-color: ${color};
          width: ${isSelected ? '28px' : '22px'};
          height: ${isSelected ? '28px' : '22px'};
          border-radius: 50%;
          border: 2px solid #ffffff;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          transition: transform 0.2s;
          ${isSelected ? 'transform: scale(1.2); outline: 3px solid #3b82f6;' : ''}
        ">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
      `;

      const customIcon = L.divIcon({
        html: markerHtml,
        className: 'custom-estate-marker',
        iconSize: isSelected ? [32, 32] : [24, 24],
        iconAnchor: isSelected ? [16, 16] : [12, 12],
      });

      try {
        const marker = L.marker([lat, lng], { icon: customIcon });

        const popupContent = `
          <div style="font-family: system-ui, -apple-system, sans-serif; min-width: 220px; padding: 2px;">
            <div style="font-weight: 700; font-size: 13px; color: #0f172a; margin-bottom: 3px;">
              ${asset.plotName}
            </div>
            <div style="margin-bottom: 6px;">
              <span style="font-size: 10px; font-weight: 700; color: #ffffff; background: ${color}; padding: 1px 6px; border-radius: 4px;">
                ${asset.category}
              </span>
            </div>
            <div style="font-size: 11px; color: #334155; line-height: 1.6; border-top: 1px solid #e2e8f0; padding-top: 5px;">
              <div><strong>Department / Occupant:</strong> ${asset.departmentOrOccupant}</div>
              <div><strong>Land Amount:</strong> ${asset.landAmount}</div>
              <div><strong>Mouza:</strong> ${asset.mouza}</div>
              <div><strong>Usage:</strong> ${asset.currentUsage}</div>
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
      } catch (err) {
        console.warn('Failed to place non-commercial marker:', asset.id, err);
      }
    });
  }, [assets, selectedAsset, onMarkerClick, isMapInitialized]);

  // Navigate to selected asset
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedAsset || !isMapInitialized) return;

    const lat = Number(selectedAsset.latitude);
    const lng = Number(selectedAsset.longitude);
    if (!isValidLatLng(lat, lng)) return;

    try {
      map.setView([lat, lng], 15);
      const marker = markersMapRef.current.get(selectedAsset.id);
      if (marker) {
        setTimeout(() => marker.openPopup(), 200);
      }
    } catch (e) {
      console.warn(e);
    }
  }, [selectedAsset, isMapInitialized]);

  const handleResetView = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(DEFAULT_CENTER, DEFAULT_ZOOM);
      onResetMap();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs relative">
      <div className="px-3 py-2 border-b border-slate-200 bg-slate-50 flex items-center justify-between text-xs z-10">
        <div className="flex items-center gap-1.5 font-bold text-slate-800">
          <MapIcon className="w-3.5 h-3.5 text-emerald-600" />
          <span>Chittagong Spatial Map</span>
          <span className="text-[11px] font-normal text-slate-500">
            ({assets.length} plots)
          </span>
        </div>

        <div className="flex items-center gap-1">
          {onSwitchToTable && (
            <button
              type="button"
              onClick={onSwitchToTable}
              className="lg:hidden flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold bg-white border border-slate-300 rounded text-slate-700 cursor-pointer"
            >
              <TableProperties className="w-3 h-3" />
              <span>Table</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleResetView}
            className="flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold bg-white border border-slate-300 rounded text-slate-700 hover:bg-slate-100 transition-colors shadow-2xs cursor-pointer"
            title="Reset map view"
          >
            <RotateCcw className="w-3 h-3 text-slate-500" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="flex-1 w-full h-full relative min-h-[300px]">
        <div ref={mapContainerRef} className="w-full h-full z-0" />

        {/* Subtle Map Legend */}
        <div className="absolute bottom-2 left-2 z-10 bg-white/95 backdrop-blur-xs p-2 rounded-md shadow-md border border-slate-200 text-[10px] space-y-1">
          <div className="font-bold text-slate-800 border-b border-slate-200 pb-0.5">
            Plot Categories
          </div>
          <div className="flex items-center gap-1.5 text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block shrink-0"></span>
            <span>CPA-Occupied</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block shrink-0"></span>
            <span>Govt. / Org.</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-600 inline-block shrink-0"></span>
            <span>Occupied Land</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-600 inline-block shrink-0"></span>
            <span>Infrastructure</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-500 inline-block shrink-0"></span>
            <span>Unusable Land</span>
          </div>
        </div>
      </div>
    </div>
  );
};
