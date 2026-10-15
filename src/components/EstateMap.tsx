import React, { useEffect, useRef, useState, useCallback } from 'react';
import L from 'leaflet';
import { RentedAsset } from '../types';
import { RotateCcw, Info, Map as MapIcon, TableProperties } from 'lucide-react';

interface EstateMapProps {
  assets: RentedAsset[];
  selectedAsset: RentedAsset | null;
  onResetMap: () => void;
  onMarkerClick: (asset: RentedAsset) => void;
  isVisible?: boolean;
  onSwitchToTable?: () => void;
}

const DEFAULT_CENTER: [number, number] = [22.325, 91.808];
const DEFAULT_ZOOM = 12;

// Strict validator to ensure LatLng values are real finite numbers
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

export const EstateMap: React.FC<EstateMapProps> = ({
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

  // Initialize Map safely only when container has measurable non-zero dimensions
  const initMapIfReady = useCallback(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) {
      // Map is already initialized; refresh size
      try {
        mapInstanceRef.current.invalidateSize();
      } catch (err) {
        console.warn('Map invalidateSize warning:', err);
      }
      return;
    }

    const rect = mapContainerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      // Container is not visible yet (e.g. display: none or still rendering); wait for size
      return;
    }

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
      console.error('Error initializing Leaflet map:', err);
    }
  }, []);

  // Monitor container size with ResizeObserver
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    initMapIfReady();

    const resizeObserver = new ResizeObserver(() => {
      initMapIfReady();
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
    };
  }, [initMapIfReady]);

  // Clean up Leaflet on unmount
  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch (e) {
          console.warn('Leaflet cleanup warning:', e);
        }
        mapInstanceRef.current = null;
        markersLayerRef.current = null;
        markersMapRef.current.clear();
      }
    };
  }, []);

  // When visibility changes (e.g. mobile tab toggled to map)
  useEffect(() => {
    if (isVisible) {
      // Allow DOM style paint before calling init or invalidateSize
      const timer = setTimeout(() => {
        initMapIfReady();
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [isVisible, initMapIfReady]);

  // Render & Update Markers whenever assets or selectedAsset changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer || !isMapInitialized) return;

    layer.clearLayers();
    markersMapRef.current.clear();

    assets.forEach((asset) => {
      const lat = Number(asset.latitude);
      const lng = Number(asset.longitude);
      if (!isValidLatLng(lat, lng)) {
        return; // Skip assets with corrupt or missing coordinates
      }

      const isSelected = selectedAsset?.id === asset.id;
      const isLeased = asset.assetType === 'Leased';
      const isAllocation =
        asset.assetType === 'Allocations' || asset.assetType === 'Allocation';

      const pinBg = isSelected
        ? '#2563eb'
        : isAllocation
        ? '#7c3aed'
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

      try {
        const marker = L.marker([lat, lng], { icon: customIcon });

        const badgeBg = isAllocation ? '#7c3aed' : isLeased ? '#0d9488' : '#ea580c';

        const popupContent = `
          <div style="font-family: system-ui, -apple-system, sans-serif; min-width: 200px; padding: 2px;">
            <div style="font-weight: 700; font-size: 13px; color: #0f172a; margin-bottom: 3px;">
              ${asset.clientName}
            </div>
            <div style="display: flex; gap: 4px; margin-bottom: 6px;">
              <span style="font-size: 10px; font-weight: 700; color: #ffffff; background: ${badgeBg}; padding: 1px 6px; border-radius: 4px;">
                ${isAllocation ? 'Allocated (6-Month)' : asset.assetType}
              </span>
              <span style="font-size: 10px; font-weight: 600; color: #0f172a; background: #e2e8f0; padding: 1px 6px; border-radius: 4px;">
                ${asset.category}
              </span>
            </div>
            <div style="font-size: 11px; color: #334155; line-height: 1.6; border-top: 1px solid #e2e8f0; padding-top: 5px;">
              <div><strong>Land Amount:</strong> ${asset.landAmount}</div>
              <div><strong>Mouza:</strong> ${asset.mouza}</div>
              ${asset.allocationDuration ? `<div><strong>Duration:</strong> <span style="font-weight: 700; color: #7c3aed;">${asset.allocationDuration}</span></div>` : ''}
              <div><strong>Agreement Date:</strong> ${asset.agreementDate}</div>
              <div><strong>Renewable Date:</strong> ${asset.renewableDate}</div>
              <div><strong>Installment Fee:</strong> <span style="font-weight: 700; color: ${asset.installmentStatus === 'Paid' ? '#059669' : '#e11d48'};">${asset.installmentAmount.toLocaleString()} BDT (${asset.installmentStatus})</span></div>
              <div><strong>Paid Amount:</strong> <span style="font-weight: 700; color: #059669;">${asset.paidAmount.toLocaleString()} BDT</span></div>
              <div><strong>Due Amount:</strong> <span style="font-weight: 700; color: ${asset.dueAmount > 0 ? '#b91c1c' : '#475569'};">${asset.dueAmount > 0 ? `${asset.dueAmount.toLocaleString()} BDT (${asset.dueMonths} ${asset.dueMonths === 1 ? 'month' : 'months'})` : '0 BDT'}</span></div>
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
        console.warn('Failed to place marker for asset:', asset.id, err);
      }
    });
  }, [assets, selectedAsset, onMarkerClick, isMapInitialized]);

  // Navigate to and open popup on selected asset with size validation
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedAsset || !isMapInitialized) return;

    const lat = Number(selectedAsset.latitude);
    const lng = Number(selectedAsset.longitude);
    if (!isValidLatLng(lat, lng)) return;

    const navigateToAsset = () => {
      if (!mapInstanceRef.current) return;
      const currentMap = mapInstanceRef.current;
      const size = currentMap.getSize();

      // Guard against size.x === 0 which causes flyTo to produce NaN coordinates
      if (!size || size.x <= 0 || size.y <= 0) {
        currentMap.invalidateSize();
        // Fallback to simple setView which doesn't perform animation divisions
        currentMap.setView([lat, lng], 15);
      } else {
        try {
          currentMap.flyTo([lat, lng], 15, {
            duration: 0.6,
          });
        } catch (err) {
          console.warn('flyTo failed, fallback to setView:', err);
          currentMap.setView([lat, lng], 15);
        }
      }

      const marker = markersMapRef.current.get(selectedAsset.id);
      if (marker) {
        setTimeout(() => {
          if (marker && mapInstanceRef.current) {
            marker.openPopup();
          }
        }, 350);
      }
    };

    // Slight delay to allow tab transitions or container resizing
    const timer = setTimeout(navigateToAsset, 150);
    return () => clearTimeout(timer);
  }, [selectedAsset, isMapInitialized]);

  const handleReset = () => {
    const map = mapInstanceRef.current;
    if (map) {
      try {
        map.closePopup();
        const size = map.getSize();
        if (size && size.x > 0 && size.y > 0) {
          map.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, { duration: 0.6 });
        } else {
          map.setView(DEFAULT_CENTER, DEFAULT_ZOOM);
        }
      } catch (err) {
        console.warn('Reset map view error:', err);
        map.setView(DEFAULT_CENTER, DEFAULT_ZOOM);
      }
    }
    onResetMap();
  };

  return (
    <div className="flex flex-col h-full bg-slate-100 rounded-lg border border-slate-200 overflow-hidden relative shadow-2xs">
      {/* Map Header */}
      <div className="bg-white px-3 py-2 border-b border-slate-200 flex items-center justify-between text-xs z-10 gap-2">
        <div className="flex items-center gap-1.5 font-bold text-slate-800">
          <MapIcon className="w-3.5 h-3.5 text-blue-600" />
          <span className="truncate">Chittagong Spatial Map ({assets.length} pins)</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Mobile-only button to quickly jump back to Table */}
          {onSwitchToTable && (
            <button
              type="button"
              onClick={onSwitchToTable}
              className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors shadow-2xs cursor-pointer"
            >
              <TableProperties className="w-3.5 h-3.5 text-teal-600" />
              <span>Table</span>
            </button>
          )}

          <button
            id="btn-reset-map"
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition-colors shadow-2xs cursor-pointer"
            title="Reset map view to default Chittagong overview"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Map Canvas */}
      <div
        id="chittagong-leaflet-map"
        ref={mapContainerRef}
        className="flex-1 w-full min-h-[320px] sm:min-h-[350px] z-0"
        style={{ height: '100%', minHeight: '320px' }}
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
