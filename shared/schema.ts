import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, numeric, smallint, uuid, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const wifiData = pgTable("wifi_data", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  timestamp: timestamp("timestamp", { withTimezone: true }).defaultNow().notNull(),
  latitude: numeric("latitude", { precision: 10, scale: 7 }).notNull(),
  longitude: numeric("longitude", { precision: 10, scale: 7 }).notNull(),
  rating: smallint("rating").notNull(),
  downloadMbps: numeric("download_mbps", { precision: 10, scale: 3 }).notNull(),
  uploadMbps: numeric("upload_mbps", { precision: 10, scale: 3 }).notNull(),
  pingMs: numeric("ping_ms", { precision: 5, scale: 2 }).notNull(),
}, (table) => ({
  timestampIdx: index("wifi_data_timestamp_idx").on(table.timestamp),
  locationIdx: index("wifi_data_location_idx").on(table.latitude, table.longitude),
}));

export const insertWifiDataSchema = createInsertSchema(wifiData).omit({
  id: true,
  timestamp: true,
}).extend({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  rating: z.number().int().min(1).max(5),
  downloadMbps: z.number().positive(),
  uploadMbps: z.number().positive(),
  pingMs: z.number().positive(),
});

export type InsertWifiData = z.infer<typeof insertWifiDataSchema>;
export type WifiData = typeof wifiData.$inferSelect;
