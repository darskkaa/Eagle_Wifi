import { useEffect, useRef, useState } from 'react';

// Use global L from window (loaded via CDN in index.html)
declare global {
  interface Window {
    L: any;
  }
}

const L = window.L;

interface HeatPoint {
  lat: number;
  lng: number;
  intensity: number;
}

interface HeatmapViewProps {
  data: HeatPoint[];
  center?: [number, number];
  zoom?: number;
  onMapReady?: (map: any) => void;
}

export default function HeatmapView({ 
  data, 
  center = [26.4619, -81.7724], 
  zoom = 18,
  onMapReady 
}: HeatmapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const heatLayerRef = useRef<any>(null);
  const [isMapReady, setIsMapReady] = useState(false);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center,
      zoom,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;
    setIsMapReady(true);
    
    if (onMapReady) {
      onMapReady(map);
    }

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [center, zoom, onMapReady]);

  useEffect(() => {
    if (!isMapReady || !mapInstanceRef.current) return;

    if (heatLayerRef.current) {
      mapInstanceRef.current.removeLayer(heatLayerRef.current);
    }

    if (data.length > 0) {
      const heatData: [number, number, number][] = data.map(point => [
        point.lat,
        point.lng,
        point.intensity
      ]);

      const heatLayer = (L as any).heatLayer(heatData, {
        radius: 25,
        blur: 15,
        maxZoom: 17,
        gradient: {
          0.0: '#ef4444',
          0.25: '#f97316', 
          0.5: '#fbbf24',
          0.75: '#14b8a6',
          1.0: '#22c55e'
        }
      });

      heatLayer.addTo(mapInstanceRef.current);
      heatLayerRef.current = heatLayer;
    }
  }, [data, isMapReady]);

  return (
    <div ref={mapRef} className="w-full h-full" data-testid="map-heatmap" />
  );
}
