import type { Express } from "express";
import { createServer, type Server } from "http";
import { mockStorage } from "./mockStorage";
import { insertWifiDataSchema } from "@shared/schema";
import { z } from "zod";

// Use mock storage if no database URL is provided, otherwise use real storage
let dataStorage;
if (process.env.DATABASE_URL) {
  const { storage } = await import("./storage");
  dataStorage = storage;
} else {
  dataStorage = mockStorage;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // POST /api/submit - Submit wifi data
  app.post("/api/submit", async (req, res) => {
    try {
      const validatedData = insertWifiDataSchema.parse(req.body);
      const result = await dataStorage.insertWifiData(validatedData);
      res.status(201).json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          error: "Validation failed", 
          details: error.errors 
        });
      } else {
        console.error("Error inserting wifi data:", error);
        res.status(500).json({ 
          error: "Failed to insert wifi data" 
        });
      }
    }
  });

  // GET /api/data - Get aggregated wifi data
  app.get("/api/data", async (req, res) => {
    try {
      const timeFilter = req.query.timeFilter as '24h' | '7d' | 'all' | undefined;
      
      // Validate timeFilter if provided
      if (timeFilter && !['24h', '7d', 'all'].includes(timeFilter)) {
        return res.status(400).json({ 
          error: "Invalid timeFilter. Must be '24h', '7d', or 'all'" 
        });
      }

      const data = await dataStorage.getAggregatedData(timeFilter || 'all');
      
      res.status(200).json(data);
    } catch (error) {
      console.error("Error fetching aggregated data:", error);
      res.status(500).json({ 
        error: "Failed to fetch aggregated data" 
        });
    }
  });

  // POST /api/speed-test - Upload speed test endpoint
  app.post("/api/speed-test", async (req, res) => {
    try {
      res.status(200).json({ success: true, received: req.body.length || 0 });
    } catch (error) {
      console.error("Error in speed test:", error);
      res.status(500).json({ error: "Speed test failed" });
    }
  });

  // GET /api/ping - Ping test endpoint
  app.get("/api/ping", async (req, res) => {
    res.status(200).json({ timestamp: Date.now() });
  });

  const httpServer = createServer(app);

  return httpServer;
}
