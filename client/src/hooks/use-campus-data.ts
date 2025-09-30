import { useState, useEffect } from 'react';
import campusData from '@/lib/fgcu-campus-data.json';

export interface CampusRoom {
  id: string;
  name: string;
  type: 'classroom' | 'lab' | 'study' | 'office';
  capacity: number;
  lat: number;
  lng: number;
}

export interface CampusBuilding {
  id: string;
  name: string;
  abbreviation: string;
  lat: number;
  lng: number;
  floors: Array<{
    floor: number;
    rooms: CampusRoom[];
  }>;
}

export function useCampusData() {
  const [buildings, setBuildings] = useState<CampusBuilding[]>([]);
  const [selectedBuilding, setSelectedBuilding] = useState<string | null>(null);
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);
  const [selectedRoomType, setSelectedRoomType] = useState<string | null>(null);

  useEffect(() => {
    setBuildings(campusData.buildings);
  }, []);

  const getRoomsByBuilding = (buildingId: string) => {
    const building = buildings.find(b => b.id === buildingId);
    return building?.floors.flatMap(f => f.rooms) || [];
  };

  const getRoomsByFloor = (buildingId: string, floor: number) => {
    const building = buildings.find(b => b.id === buildingId);
    return building?.floors.find(f => f.floor === floor)?.rooms || [];
  };

  const getFilteredRooms = () => {
    let rooms: CampusRoom[] = [];
    
    if (selectedBuilding) {
      rooms = getRoomsByBuilding(selectedBuilding);
      
      if (selectedFloor !== null) {
        rooms = getRoomsByFloor(selectedBuilding, selectedFloor);
      }
    } else {
      // Get all rooms from all buildings
      rooms = buildings.flatMap(building => 
        building.floors.flatMap(floor => floor.rooms)
      );
    }
    
    if (selectedRoomType) {
      rooms = rooms.filter(room => room.type === selectedRoomType);
    }
    
    return rooms;
  };

  const resetFilters = () => {
    setSelectedBuilding(null);
    setSelectedFloor(null);
    setSelectedRoomType(null);
  };

  return {
    buildings,
    selectedBuilding,
    selectedFloor,
    selectedRoomType,
    setSelectedBuilding,
    setSelectedFloor,
    setSelectedRoomType,
    getRoomsByBuilding,
    getRoomsByFloor,
    getFilteredRooms,
    resetFilters
  };
}
