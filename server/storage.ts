import { type InsertWifiData, type WifiData, wifiData } from "@shared/schema";
import { db } from "./db";
import { sql, gte, and } from "drizzle-orm";

if (!db) {
  throw new Error("Database not initialized. DATABASE_URL environment variable is required for production use.");
}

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

export class DbStorage implements IStorage {
  async insertWifiData(data: InsertWifiData): Promise<WifiData> {
    const [inserted] = await db.insert(wifiData).values({
      latitude: data.latitude.toString(),
      longitude: data.longitude.toString(),
      rating: data.rating,
      downloadMbps: data.downloadMbps.toString(),
      uploadMbps: data.uploadMbps.toString(),
      pingMs: data.pingMs.toString(),
    }).returning();
    return inserted;
  }

  async getWifiData(timeFilter: '24h' | '7d' | 'all' = 'all'): Promise<WifiData[]> {
    const conditions = [];
    
    if (timeFilter !== 'all') {
      const now = new Date();
      const cutoffTime = new Date(now);
      
      if (timeFilter === '24h') {
        cutoffTime.setHours(now.getHours() - 24);
      } else if (timeFilter === '7d') {
        cutoffTime.setDate(now.getDate() - 7);
      }
      
      conditions.push(gte(wifiData.submissionTimestamp, cutoffTime));
    }

    const query = conditions.length > 0
      ? db.select().from(wifiData).where(and(...conditions))
      : db.select().from(wifiData);

    return await query;
  }

  async getAggregatedData(timeFilter: '24h' | '7d' | 'all' = 'all'): Promise<AggregatedWifiData[]> {
    const conditions = [];
    
    if (timeFilter !== 'all') {
      const now = new Date();
      const cutoffTime = new Date(now);
      
      if (timeFilter === '24h') {
        cutoffTime.setHours(now.getHours() - 24);
      } else if (timeFilter === '7d') {
        cutoffTime.setDate(now.getDate() - 7);
      }
      
      conditions.push(gte(wifiData.submissionTimestamp, cutoffTime));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const results = await db
      .select({
        roundedLat: sql<string>`ROUND(CAST(${wifiData.latitude} AS NUMERIC), 5)`,
        roundedLng: sql<string>`ROUND(CAST(${wifiData.longitude} AS NUMERIC), 5)`,
        avgRating: sql<string>`AVG(${wifiData.rating})`,
        avgDownloadMbps: sql<string>`AVG(CAST(${wifiData.downloadMbps} AS NUMERIC))`,
        avgUploadMbps: sql<string>`AVG(CAST(${wifiData.uploadMbps} AS NUMERIC))`,
        avgPingMs: sql<string>`AVG(CAST(${wifiData.pingMs} AS NUMERIC))`,
        count: sql<number>`COUNT(*)`,
      })
      .from(wifiData)
      .where(whereClause)
      .groupBy(
        sql`ROUND(CAST(${wifiData.latitude} AS NUMERIC), 5)`,
        sql`ROUND(CAST(${wifiData.longitude} AS NUMERIC), 5)`
      );

    return results.map((row) => ({
      latitude: parseFloat(row.roundedLat),
      longitude: parseFloat(row.roundedLng),
      avgRating: parseFloat(row.avgRating),
      avgDownloadMbps: parseFloat(row.avgDownloadMbps),
      avgUploadMbps: parseFloat(row.avgUploadMbps),
      avgPingMs: parseFloat(row.avgPingMs),
      count: row.count,
    }));
  }
}

export const storage = new DbStorage();
