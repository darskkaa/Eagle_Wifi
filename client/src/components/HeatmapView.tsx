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

interface UserLocation {
  lat: number;
  lng: number;
  accuracy: number;
}

interface HeatmapViewProps {
  data: HeatPoint[];
  center?: [number, number];
  zoom?: number;
  onMapReady?: (map: any) => void;
  userLocation?: UserLocation;
  onLocationUpdate?: (location: UserLocation) => void;
  campusData?: any;
}

export default function HeatmapView({ 
  data, 
  center = [26.4619, -81.7724], 
  zoom = 18,
  onMapReady,
  userLocation,
  onLocationUpdate,
  campusData
}: HeatmapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const heatLayerRef = useRef<any>(null);
  const userMarkerRef = useRef<any>(null);
  const accuracyCircleRef = useRef<any>(null);
  const [isMapReady, setIsMapReady] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [currentUserLocation, setCurrentUserLocation] = useState<UserLocation | null>(null);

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
          if (map) {
            map.remove();
            mapInstanceRef.current = null;
          }
        };
  }, [center, zoom, onMapReady]);

  // Real-time location tracking
  useEffect(() => {
    if (!isTracking) return;
    
    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const newLocation: UserLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy
        };
        setCurrentUserLocation(newLocation);
        
        // Update parent component
        if (onLocationUpdate) {
          onLocationUpdate(newLocation);
        }
      },
      (error) => {
        console.error('Location tracking error:', error);
        setIsTracking(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 1000 // Update every second
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [isTracking, onLocationUpdate]);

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

  // Create animated FGCU-themed marker
  const createAnimatedUserIcon = (isTracking: boolean) => {
    return L.divIcon({
      className: 'fgcu-user-marker',
      html: `
        <div class="relative">
          <div class="w-8 h-8 bg-blue-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
            <div class="w-3 h-3 bg-white rounded-full"></div>
          </div>
          ${isTracking ? '<div class="absolute inset-0 bg-blue-400 rounded-full animate-ping"></div>' : ''}
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
  };

  // Effect to handle user location marker with real-time updates
  useEffect(() => {
    if (!isMapReady || !mapInstanceRef.current) return;

    const locationToShow = currentUserLocation || userLocation;
    if (!locationToShow) return;

    // Remove existing user marker
    if (userMarkerRef.current) {
      mapInstanceRef.current.removeLayer(userMarkerRef.current);
    }

    // Create animated user location marker
    const userIcon = createAnimatedUserIcon(isTracking);
    const userMarker = L.marker([locationToShow.lat, locationToShow.lng], {
      icon: userIcon
    }).addTo(mapInstanceRef.current);

    userMarker.bindPopup(`
      <div style="text-align: center;">
        <strong>Your Location</strong><br>
        <small>${locationToShow.lat.toFixed(6)}, ${locationToShow.lng.toFixed(6)}</small><br>
        <small>Accuracy: ±${Math.round(locationToShow.accuracy)}m</small>
        ${isTracking ? '<br><small class="text-blue-600">Live Tracking</small>' : ''}
      </div>
    `);

    userMarkerRef.current = userMarker;

    // Center map on user location if it's far from current center
    const currentCenter = mapInstanceRef.current.getCenter();
    const distance = currentCenter.distanceTo([locationToShow.lat, locationToShow.lng]);
    
    if (distance > 1000) { // If more than 1km away
      mapInstanceRef.current.setView([locationToShow.lat, locationToShow.lng], 18);
    }

    return () => {
      if (userMarkerRef.current && mapInstanceRef.current) {
        mapInstanceRef.current.removeLayer(userMarkerRef.current);
        userMarkerRef.current = null;
      }
    };
  }, [currentUserLocation, userLocation, isMapReady, isTracking]);

  // Dynamic accuracy circle
  useEffect(() => {
    if (!isMapReady || !mapInstanceRef.current) return;

    const locationToShow = currentUserLocation || userLocation;
    if (!locationToShow) return;

    // Remove existing accuracy circle
    if (accuracyCircleRef.current) {
      mapInstanceRef.current.removeLayer(accuracyCircleRef.current);
    }

    // Create new accuracy circle
    const accuracyCircle = L.circle([locationToShow.lat, locationToShow.lng], {
      radius: locationToShow.accuracy,
      color: '#3b82f6',
      fillColor: '#3b82f6',
      fillOpacity: 0.1,
      weight: 2,
      dashArray: '5, 5'
    }).addTo(mapInstanceRef.current);

    accuracyCircleRef.current = accuracyCircle;

    return () => {
      if (accuracyCircleRef.current && mapInstanceRef.current) {
        mapInstanceRef.current.removeLayer(accuracyCircleRef.current);
        accuracyCircleRef.current = null;
      }
    };
  }, [currentUserLocation, userLocation, isMapReady]);

  const updateUserLocation = () => {
    if (!isMapReady || !mapInstanceRef.current) return;
    
    setIsLocating(true);
    
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;
          const accuracy = position.coords.accuracy;
          
          const newLocation: UserLocation = { 
            lat: userLat, 
            lng: userLng, 
            accuracy: accuracy 
          };
          
          setCurrentUserLocation(newLocation);
          
          // Update parent component
          if (onLocationUpdate) {
            onLocationUpdate(newLocation);
          }
          
          // Center map on user location with high zoom
          mapInstanceRef.current.setView([userLat, userLng], 20);
          
          setIsLocating(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setIsLocating(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0 // Force fresh location
        }
      );
    } else {
      setIsLocating(false);
    }
  };

  const toggleTracking = () => {
    setIsTracking(!isTracking);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (userMarkerRef.current && mapInstanceRef.current) {
        mapInstanceRef.current.removeLayer(userMarkerRef.current);
      }
      if (accuracyCircleRef.current && mapInstanceRef.current) {
        mapInstanceRef.current.removeLayer(accuracyCircleRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full h-full relative z-0" data-testid="map-heatmap">
      <div ref={mapRef} className="w-full h-full" />
      
      {/* Location Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        {/* My Location Button */}
        <button
          onClick={updateUserLocation}
          disabled={!isMapReady || isLocating}
          className="bg-white hover:bg-gray-50 disabled:bg-gray-100 text-gray-700 hover:text-gray-900 disabled:text-gray-400 p-3 rounded-lg shadow-lg border border-gray-200 transition-all duration-200 flex items-center gap-2"
          title="Find my location"
        >
          {isLocating ? (
            <>
              <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm font-medium">Locating...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm font-medium">My Location</span>
            </>
          )}
        </button>

        {/* Live Tracking Toggle */}
        <button
          onClick={toggleTracking}
          disabled={!isMapReady}
          className={`p-3 rounded-lg shadow-lg border transition-all duration-200 flex items-center gap-2 ${
            isTracking 
              ? 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600' 
              : 'bg-white hover:bg-gray-50 text-gray-700 hover:text-gray-900 border-gray-200'
          }`}
          title={isTracking ? "Stop live tracking" : "Start live tracking"}
        >
          {isTracking ? (
            <>
              <div className="w-4 h-4 bg-white rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Live</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span className="text-sm font-medium">Track</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
