import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, numeric, smallint, uuid, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const wifiData = pgTable("wifi_data", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  latitude: numeric("latitude", { precision: 10, scale: 7 }).notNull(),
  longitude: numeric("longitude", { precision: 10, scale: 7 }).notNull(),
  rating: smallint("rating").notNull(),
  downloadMbps: numeric("download_mbps", { precision: 10, scale: 3 }).notNull(),
  uploadMbps: numeric("upload_mbps", { precision: 10, scale: 3 }).notNull(),
  pingMs: numeric("ping_ms", { precision: 10, scale: 3 }).notNull(),
  submissionTimestamp: timestamp("submission_timestamp", { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  timestampIdx: index("idx_wifi_time").on(table.submissionTimestamp.desc()),
  locationIdx: index("idx_wifi_location").on(table.latitude, table.longitude),
}));

export const insertWifiDataSchema = createInsertSchema(wifiData).omit({
  id: true,
  submissionTimestamp: true,
}).extend({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  rating: z.number().int().min(1).max(5),
  downloadMbps: z.number().positive().max(1000), // Reasonable max
  uploadMbps: z.number().positive().max(1000),
  pingMs: z.number().positive().max(1000), // Max 1 second
}).refine((data) => {
  // Validate that upload is not significantly higher than download
  return data.uploadMbps <= data.downloadMbps * 1.5;
}, {
  message: "Upload speed cannot be significantly higher than download speed",
  path: ["uploadMbps"]
}).refine((data) => {
  // Validate ping is reasonable for WiFi
  return data.pingMs >= 1 && data.pingMs <= 500;
}, {
  message: "Ping must be between 1ms and 500ms",
  path: ["pingMs"]
});

export type InsertWifiData = z.infer<typeof insertWifiDataSchema>;
export type WifiData = typeof wifiData.$inferSelect;
