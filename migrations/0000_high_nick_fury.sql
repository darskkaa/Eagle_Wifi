CREATE TABLE "wifi_data" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"timestamp" timestamp with time zone DEFAULT now() NOT NULL,
	"latitude" numeric(10, 7) NOT NULL,
	"longitude" numeric(10, 7) NOT NULL,
	"rating" smallint NOT NULL,
	"download_mbps" numeric(10, 3) NOT NULL,
	"upload_mbps" numeric(10, 3) NOT NULL,
	"ping_ms" numeric(5, 2) NOT NULL
);
--> statement-breakpoint
CREATE INDEX "wifi_data_timestamp_idx" ON "wifi_data" USING btree ("timestamp");--> statement-breakpoint
CREATE INDEX "wifi_data_location_idx" ON "wifi_data" USING btree ("latitude","longitude");