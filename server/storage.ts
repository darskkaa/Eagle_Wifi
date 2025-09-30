import { type InsertWifiData, type WifiData } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  insertWifiData(data: InsertWifiData): Promise<WifiData>;
  getWifiData(timeFilter?: '24h' | '7d' | 'all'): Promise<WifiData[]>;
}

export class MemStorage implements IStorage {
  private wifiData: Map<string, WifiData>;

  constructor() {
    this.wifiData = new Map();
  }

  async insertWifiData(data: InsertWifiData): Promise<WifiData> {
    const id = randomUUID();
    const wifiDataPoint: WifiData = {
      ...data,
      id,
      timestamp: new Date(),
      latitude: data.latitude.toString(),
      longitude: data.longitude.toString(),
      rating: data.rating,
      downloadMbps: data.downloadMbps.toString(),
      uploadMbps: data.uploadMbps.toString(),
      pingMs: data.pingMs.toString(),
    };
    this.wifiData.set(id, wifiDataPoint);
    return wifiDataPoint;
  }

  async getWifiData(timeFilter: '24h' | '7d' | 'all' = 'all'): Promise<WifiData[]> {
    const now = new Date();
    const allData = Array.from(this.wifiData.values());

    if (timeFilter === 'all') {
      return allData;
    }

    const cutoffTime = new Date(now);
    if (timeFilter === '24h') {
      cutoffTime.setHours(now.getHours() - 24);
    } else if (timeFilter === '7d') {
      cutoffTime.setDate(now.getDate() - 7);
    }

    return allData.filter((data) => new Date(data.timestamp) >= cutoffTime);
  }
}

export const storage = new MemStorage();
