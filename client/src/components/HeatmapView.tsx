import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Extend Leaflet types for heatLayer
declare module 'leaflet' {
  interface HeatLayer extends L.Layer {
    setLatLngs(latlngs: any[]): this;
    addLatLng(latlng: any): this;
  }
  function heatLayer(latlngs: any[], options?: any): HeatLayer;
}

interface HeatPoint {
  lat: number;
  lng: number;
  intensity: number;
}

interface HeatmapViewProps {
  data: HeatPoint[];
  center?: [number, number];
  zoom?: number;
  onMapReady?: (map: L.Map) => void;
}

export default function HeatmapView({ 
  data, 
  center = [26.4619, -81.7724], 
  zoom = 18,
  onMapReady 
}: HeatmapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const heatLayerRef = useRef<L.HeatLayer | null>(null);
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

      // @ts-ignore - leaflet.heat types
      const heatLayer = L.heatLayer(heatData, {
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
