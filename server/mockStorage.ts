import { type InsertWifiData, type WifiData } from "@shared/schema";

export type AggregatedWifiData = {
  latitude: number;
  longitude: number;
  avgRating: number;
  avgDownloadMbps: number;
  avgUploadMbps: number;
  avgPingMs: number;
  count: number;
};

export interface IStorage {
  insertWifiData(data: InsertWifiData): Promise<WifiData>;
  getWifiData(timeFilter?: '24h' | '7d' | 'all'): Promise<WifiData[]>;
  getAggregatedData(timeFilter?: '24h' | '7d' | 'all'): Promise<AggregatedWifiData[]>;
}

export class MockStorage implements IStorage {
  private data: WifiData[] = [];

  async insertWifiData(data: InsertWifiData): Promise<WifiData> {
    const newRecord: WifiData = {
      id: crypto.randomUUID(),
      timestamp: new Date(),
      latitude: data.latitude.toString(),
      longitude: data.longitude.toString(),
      rating: data.rating,
      downloadMbps: data.downloadMbps.toString(),
      uploadMbps: data.uploadMbps.toString(),
      pingMs: data.pingMs.toString(),
    };
    
    this.data.push(newRecord);
    return newRecord;
  }

  async getWifiData(timeFilter: '24h' | '7d' | 'all' = 'all'): Promise<WifiData[]> {
    const now = new Date();
    let filteredData = this.data;

    if (timeFilter !== 'all') {
      const cutoffTime = new Date(now);
      
      if (timeFilter === '24h') {
        cutoffTime.setHours(now.getHours() - 24);
      } else if (timeFilter === '7d') {
        cutoffTime.setDate(now.getDate() - 7);
      }
      
      filteredData = this.data.filter(record => record.timestamp >= cutoffTime);
    }

    return filteredData;
  }

  async getAggregatedData(timeFilter: '24h' | '7d' | 'all' = 'all'): Promise<AggregatedWifiData[]> {
    const wifiData = await this.getWifiData(timeFilter);
    
    // Group by rounded coordinates (similar to the database query)
    const grouped = new Map<string, WifiData[]>();
    
    for (const record of wifiData) {
      const lat = parseFloat(record.latitude);
      const lng = parseFloat(record.longitude);
      const roundedLat = Math.round(lat * 100000) / 100000;
      const roundedLng = Math.round(lng * 100000) / 100000;
      const key = `${roundedLat},${roundedLng}`;
      
      if (!grouped.has(key)) {
        grouped.set(key, []);
      }
      grouped.get(key)!.push(record);
    }

    // Calculate averages for each group
    const result: AggregatedWifiData[] = [];
    
    for (const [key, records] of grouped) {
      const [lat, lng] = key.split(',').map(Number);
      
      const avgRating = records.reduce((sum, r) => sum + r.rating, 0) / records.length;
      const avgDownloadMbps = records.reduce((sum, r) => sum + parseFloat(r.downloadMbps), 0) / records.length;
      const avgUploadMbps = records.reduce((sum, r) => sum + parseFloat(r.uploadMbps), 0) / records.length;
      const avgPingMs = records.reduce((sum, r) => sum + parseFloat(r.pingMs), 0) / records.length;
      
      result.push({
        latitude: lat,
        longitude: lng,
        avgRating,
        avgDownloadMbps,
        avgUploadMbps,
        avgPingMs,
        count: records.length,
      });
    }

    return result;
  }
}

export const mockStorage = new MockStorage();
